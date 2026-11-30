import { useEffect } from "react";
import { useLocation } from "react-router";
import { missingPageTarget } from "../../content/missing-page";

export default function MissingPageRedirect() {
  const { pathname } = useLocation();
  const target =
    import.meta.env.BASE_URL + missingPageTarget(pathname).slice(1);
  useEffect(() => {
    window.location.replace(target);
  }, [target]);
  return (
    <>
      <meta name="robots" content="noindex" />
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
    </>
  );
}
