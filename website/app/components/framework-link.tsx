import type { ComponentProps } from "react";
import { Link } from "../lib/i18n";

export function FrameworkLink({
  href,
  prefetch,
  ...props
}: ComponentProps<"a"> & { prefetch?: boolean }) {
  if (!href) return <a {...props} />;
  const active = (props as Record<string, unknown>)["data-active"] === true;
  return (
    <Link
      to={href}
      prefetch={prefetch ? "intent" : "none"}
      aria-current={active ? "page" : undefined}
      {...props}
    />
  );
}
