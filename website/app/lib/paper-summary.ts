import { paperDiscoveryDescription } from "../../content/paper-browser";

const citationText = (value: string) =>
  value
    .trim()
    .replace(/[.。]+$/, "")
    .toLowerCase();

export function paperReaderSummary(description: string, publication: string) {
  const text = paperDiscoveryDescription(description).trim();
  if (
    citationText(text) === citationText(publication) ||
    /Indexed from the existing GameMap catalog or research notes\.?$/i.test(
      text,
    )
  )
    return "";
  return text;
}
