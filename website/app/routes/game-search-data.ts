import type { LoaderFunctionArgs } from "react-router";
import { gameSearchFor } from "../lib/game-catalog.server";

export function loader({ request }: LoaderFunctionArgs) {
  return Response.json(gameSearchFor(request));
}
