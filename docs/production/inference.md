# Runtime AI inference under a decision deadline

A courier reaches a bridge at simulation tick 123. A model asked to choose a route at tick 120 sends back a perfectly valid crossing at tick 124. By then the courier has stopped and the bridge may have closed. The game needs a rule for which decision takes effect, even when the model never responds.

## Define the decision in simulation time

Use a fixed simulation step for this example. [Godot 4.5 distinguishes physics updates from rendering](https://docs.godotengine.org/en/4.5/tutorials/scripting/idle_and_physics_processing.html) and defaults to 60 physics steps per second. Three steps at that rate represent 50 ms of simulated time. A stalled main thread or a pause can change how much wall time elapses.

At tick 120, record a snapshot. At the start of tick 123, collect the results already visible to the simulation. Pick an action once and close the request. This design deliberately waits for a known decision point even when a result arrives early. A controller that acts as soon as possible needs a different comparison because it can change the route before tick 123.

| Stage | Data held by the game | Check |
| --- | --- | --- |
| Observe | Entity, session, request ID, tick and relevant world state | A reset starts a new session. Each decision gets a unique ID within it. |
| Infer | Immutable input, model version and action options | The worker returns a proposal. Only the simulation can change the world. |
| Commit | Current legal actions, due tick and visible results | Reject an old session, a superseded request, a missed deadline or an illegal action. |
| Recover | Selected action, reason and next decision point | Run a local fallback once. Discard later replies for the closed request. |

Use separate clocks for separate questions. Take monotonic timestamps on the game process when sampling the observation, queuing the job, receiving a usable result and applying the action. The difference between the first and last timestamps measures how old the observation was at use. A remote service can report its own queue and execution durations. Subtracting a server timestamp from a client timestamp requires a known clock relationship.

## Choose where the model runs

**Local CPU.** Start with a single pending decision per entity and a bounded work queue. For a replaceable route suggestion, discard superseded work before starting the next inference. Preserve earlier inputs when a recurrent model depends on their order. Record the worker count and the threads each inference uses. [ONNX Runtime’s thread guide](https://onnxruntime.ai/docs/performance/tune-performance/threading.html) describes parallelism within an operator. Several sessions can compete with the simulation even when each model runs quickly in isolation.

**Local GPU.** Measure input transfer, scheduling, execution and readback under the intended rendering load. [ONNX Runtime’s I/O binding guide](https://onnxruntime.ai/docs/performance/tune-performance/iobinding.html) explains when execution includes copies between the CPU and device. A device-resident output still needs a transfer if the game consumes it on the CPU.

In Unity Sentis 2.1, the worker owns the tensor referenced by [`PeekOutput`](https://docs.unity3d.com/Packages/com.unity.sentis@2.1/manual/get-the-output.html). Running the worker again can change that data. Use [`ReadbackAndCloneAsync`](https://docs.unity3d.com/Packages/com.unity.sentis@2.1/manual/read-output-async.html) when a CPU copy is needed. In this design, finish the copy before reusing the worker, associate the copy with the original request and release it after use. Timestamp availability when the simulation can read the decision.

**Remote service.** Include transmission, queueing and decoding in the observed delay. [NVIDIA Triton’s dynamic batcher](https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/batcher.html) can wait for more requests before dispatch. Its `max_queue_delay_microseconds` controls that batching wait. Other queues, execution and return traffic still consume time. Compare larger batches under the same arrival schedule and count how many results arrive in time to play.

## Check the deadline without a model

Save this example as `decision.py` and run `python3 decision.py`. Each row represents a separate trial with one outstanding request. The arrival value is the first tick at which the result is visible when the queue is sampled. The script uses a stationary courier for which stopping is always legal.

```python
def choose(tick, session, pending, allowed, completed):
    request_id, due = pending
    if tick < due:
        return "wait", pending
    if tick > due:
        return "stop", None
    for key, epoch, visible, action in completed:
        if key == request_id and epoch == session and visible <= due:
            if action in allowed:
                return action, None
            break
    return "stop", None


for arrival, epoch, allowed in [
    (123, 7, {"cross"}),
    (124, 7, {"cross"}),
    (122, 6, {"cross"}),
    (122, 7, set()),
]:
    result = [(9, epoch, arrival, "cross")]
    action, pending = choose(123, 7, (9, 123), allowed, result)
    print(action, pending)


assert choose(122, 7, (9, 123), set(), []) == ("wait", (9, 123))
assert choose(123, 7, (9, 123), set(), []) == ("stop", None)
assert choose(124, 7, (9, 123), {"cross"}, [(9, 7, 122, "cross")]) == ("stop", None)
```

Expect `cross None` followed by three lines of `stop None`. The first reply is visible at the deadline. The next replies are late, from a previous session and invalid after a bridge closure. In all four trials the request closes. The assertions cover an early poll, a missing reply and a controller that misses the decision tick. Even an early reply is discarded if the controller can no longer act on schedule. In a live system, remove it from the pending map and record each rejection reason separately. The script checks the selection rule only. It simulates neither a worker nor a network.

## Adapt the fallback to the game

**2D platformer.** Put a decision marker before the last safe stopping point. Replay the same approach at a fixed velocity with an open bridge and a bridge that closes after observation. When the result is late, brake locally. Check the character’s final position and contact with the platform. A neutral input can still allow a moving character to coast over the edge. Move the marker back if the fallback cannot stop in time.

For a placement estimate, suppose the character travels at 6 tiles per second during a 50 ms wait and then brakes at a constant 12 tiles per second squared. It travels 0.3 tiles while waiting and another 1.5 tiles while braking, from speed squared divided by twice the deceleration. Start the request more than 1.8 tiles from the edge, measured from the leading contact point. This calculation assumes a level surface and continuous motion. Verify the margin in discrete simulation steps at each supported speed.

**3D companion.** Let the model nominate the next doorway. Keep steering and collision checks in the controller. Close the door while the query is pending. Revalidate the target against the current navigation data and check clearance before moving. If the route fails, wait at a valid location and request a new path. Record the proposed destination, the actual path endpoint and the actor’s position. The [engine verification procedure](engine-operations.md) separates stale navigation from a blocked character.

## Compare responsiveness and task quality

Run a scripted controller, the model with local fallback and the fallback alone from the same saved states. Include a cold launch, a warmed run, a busy rendering scene and a burst of simultaneous requests. Inject replies one tick before, at and one tick after the deadline. Repeat with a reset during inference and with no reply. Keep the input schedule, model revision and device settings with each trace.

For each scheduled decision, record whether the game used a valid reply, ran the fallback or cancelled the request after a reset. Count a missing reply as a missed deadline for every request still active at its due tick. Report successful crossings per attempted crossing so that a route requiring several decisions counts once. For completed requests, report the median and upper percentiles of response time with the sample count and observation window. Also report frame times and peak queue length. Dean and Barroso’s [The Tail at Scale](https://research.google/pubs/the-tail-at-scale/) explains why occasional long delays matter in shared services. Set the gameplay deadline from the action and scene under test.

A higher crossing rate can come from the fallback. Compare against the fallback-only trial and inspect which action actually ran. Treat repeated frames within a run as related observations. To test a new environment, repeat the comparison on held-out layouts. For networked play, route decisions through the [multiplayer authority](multiplayer.md).
