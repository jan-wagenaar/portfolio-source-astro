const PROJECT_CATEGORIES = {
  "web-development": { label: "Web Development" },
  "low-code": { label: "Low Code" },
} as const;

export type ProjectCategory = keyof typeof PROJECT_CATEGORIES;
export default PROJECT_CATEGORIES;
