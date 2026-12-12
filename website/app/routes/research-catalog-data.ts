import type { LoaderFunctionArgs } from "react-router";
import { researchCatalogFor } from "../lib/research-catalog.server";

export function loader({ request }: LoaderFunctionArgs) {
  return Response.json(researchCatalogFor(request));
}
