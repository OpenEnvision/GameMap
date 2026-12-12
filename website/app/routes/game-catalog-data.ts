import type { LoaderFunctionArgs } from "react-router";
import { gameCatalogFor } from "../lib/game-catalog.server";

export function loader({ request }: LoaderFunctionArgs) {
  return Response.json(gameCatalogFor(request));
}
