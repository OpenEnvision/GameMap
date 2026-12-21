import type { LoaderFunctionArgs } from "react-router";
import { resourceCatalogFor } from "../lib/resource-catalog.server";

export function loader({ request }: LoaderFunctionArgs) {
  return Response.json(resourceCatalogFor(request));
}
