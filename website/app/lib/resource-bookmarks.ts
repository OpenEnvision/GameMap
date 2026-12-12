import { useEffect, useState } from "react";

const legacyKey = "gamemap-saved-v1";
const bookmarkPrefix = "gamemap-saved-resource-v2:";

function readBookmarks(storage: Storage) {
  const saved = new Set<string>();
  let legacyInvalid = false;
  try {
    const legacy: unknown = JSON.parse(storage.getItem(legacyKey) ?? "[]");
    if (Array.isArray(legacy)) {
      for (const id of legacy) if (typeof id === "string") saved.add(id);
    } else legacyInvalid = true;
  } catch {
    legacyInvalid = true;
  }

  // Per-resource preferences override the legacy list. An unsave must keep
  // overriding a saved entry from that list on reload and in other tabs.
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (!key?.startsWith(bookmarkPrefix)) continue;
    const id = key.slice(bookmarkPrefix.length);
    const value = storage.getItem(key);
    if (value === "1") saved.add(id);
    if (value === "0") saved.delete(id);
  }
  return { saved, legacyInvalid };
}

export function useResourceBookmarks() {
  const [saved, setSaved] = useState<ReadonlySet<string>>(() => new Set());
  const [notice, setNotice] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      try {
        const bookmarks = readBookmarks(window.localStorage);
        setSaved(bookmarks.saved);
        if (bookmarks.legacyInvalid)
          setNotice("Your saved collection could not be read.");
      } catch {
        setNotice("Your saved collection could not be read.");
      }
    };
    const onStorage = ({ key }: StorageEvent) => {
      if (key === null || key === legacyKey || key.startsWith(bookmarkPrefix))
        sync();
    };
    window.addEventListener("storage", onStorage);
    sync();
    setReady(true);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleSave = (id: string) => {
    const shouldSave = !saved.has(id);
    try {
      // Each action writes only the affected bookmark, so other tabs cannot
      // overwrite unrelated bookmarks with an older snapshot.
      window.localStorage.setItem(bookmarkPrefix + id, shouldSave ? "1" : "0");
      setSaved(readBookmarks(window.localStorage).saved);
    } catch {
      setSaved((previous) => {
        const next = new Set(previous);
        if (shouldSave) next.add(id);
        else next.delete(id);
        return next;
      });
      setNotice(
        "Your browser could not save this collection. It is available for this session.",
      );
    }
  };

  return { saved, ready, notice, toggleSave };
}
