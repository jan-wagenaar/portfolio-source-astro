const PROJECT_CATEGORIES = {
  "low-code": { label: "Low Code" },
  "web-development": { label: "Web Development" },
} as const;

export type ProjectCategory = keyof typeof PROJECT_CATEGORIES;
export default PROJECT_CATEGORIES;
