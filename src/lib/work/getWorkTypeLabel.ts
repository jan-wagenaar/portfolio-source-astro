const getWorkTypeLabel = (type: "low-code" | "web-development") => {
  switch (type) {
    case "low-code":
      return "Low code";
    case "web-development":
      return "Web development";
  }
};

export default getWorkTypeLabel;
