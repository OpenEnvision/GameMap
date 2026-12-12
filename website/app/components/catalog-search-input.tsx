import { useEffect, useRef, useState, type ComponentProps } from "react";
import { useLocation, useNavigationType } from "react-router";

type Props = Omit<ComponentProps<"input">, "value" | "onChange"> & {
  value: string;
  onSearch: (value: string) => void;
};

// Router replacements may commit after a newer keystroke. Keep the draft in
// the field itself so typing never waits for a large results grid to render.
function useSearchDraft(value: string, onSearch: Props["onSearch"]) {
  const [draft, setDraft] = useState(value);
  const pending = useRef<string | null>(null);
  const composing = useRef(false);
  const { key } = useLocation();
  const navigation = useNavigationType();

  useEffect(() => {
    if (composing.current) return;
    if (
      navigation === "REPLACE" &&
      pending.current !== null &&
      pending.current !== value
    )
      return;
    pending.current = null;
    setDraft(value);
  }, [value, key, navigation]);

  function commit(next: string) {
    setDraft(next);
    if (pending.current === next) return;
    pending.current = next;
    onSearch(next);
  }
  return { draft, composing, commit, setDraft };
}

export function CatalogSearchInput({ value, onSearch, ...props }: Props) {
  const { draft, composing, commit, setDraft } = useSearchDraft(
    value,
    onSearch,
  );
  return (
    <input
      {...props}
      value={draft}
      onCompositionStart={() => {
        composing.current = true;
      }}
      onCompositionEnd={(event) => {
        composing.current = false;
        commit(event.currentTarget.value);
      }}
      onChange={(event) => {
        if (composing.current) setDraft(event.currentTarget.value);
        else commit(event.currentTarget.value);
      }}
      onKeyDown={(event) => {
        if (
          event.key === "Escape" &&
          draft &&
          !composing.current &&
          !event.nativeEvent.isComposing
        ) {
          event.preventDefault();
          commit("");
        }
      }}
    />
  );
}
