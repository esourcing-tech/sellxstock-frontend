// utils/slugify.ts

export const slugify = (text: string) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")   // space or special char → hyphen
    .replace(/(^-|-$)+/g, "");     // remove starting/ending hyphens
};
