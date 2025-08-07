import { books } from "./book";

// Extract all tags from all books and remove duplicates
const allTags = Array.from(
  new Set(books.flatMap((book) => book.tags).filter(Boolean))
).sort();

export const tags = allTags;

// Create a type for the tag values
export type Tag = (typeof allTags)[number];

// Create a record of tags with their display names
export const tagLabels: Record<Tag, string> = allTags.reduce(
  (acc, tag) => ({
    ...acc,
    [tag]: tag
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
  }),
  {} as Record<Tag, string>
);
