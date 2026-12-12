import type { LoaderFunctionArgs } from "react-router";
import { paperCatalogFor } from "../lib/paper-catalog.server";

export function loader({ request }: LoaderFunctionArgs) {
  return Response.json(paperCatalogFor(request));
}
