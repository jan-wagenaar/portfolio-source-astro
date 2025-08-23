export type ContactType = "email" | "phone";

// This code will be obfuscated in the build step to hide email and phone from bots

function getContact(anchorElement: HTMLAnchorElement): void {
  const contactType = anchorElement.getAttribute(
    "data-contact-type",
  ) as ContactType;
  if (!anchorElement) throw new Error("anchorElement not found");
  if (!contactType) throw new Error("Contact type not specified");

  function reveal(): void {
    if (!anchorElement) throw new Error("anchorElement not found");
    if (contactType === "email") {
      anchorElement.href = `mailto:redacted@example.invalid`;
    } else if (contactType === "phone") {
      anchorElement.href = `tel:REDACTED`;
    }
    anchorElement.removeEventListener("mouseenter", reveal);
    anchorElement.removeEventListener("focus", reveal);
  }

  anchorElement.addEventListener("mouseenter", reveal);
  anchorElement.addEventListener("focus", reveal);
}

const links =
  document.querySelectorAll<HTMLAnchorElement>(`a[data-contact-type]`);
links.forEach((item) => getContact(item));
