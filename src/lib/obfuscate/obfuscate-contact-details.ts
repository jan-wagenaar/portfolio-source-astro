import { decodeContactValue } from "./contact-value";

export type ContactType = "email" | "phone";

function getContact(anchorElement: HTMLAnchorElement): void {
  const contactType = anchorElement.getAttribute("data-contact-type");
  const encodedContactValue = anchorElement.getAttribute("data-contact-value");
  if (contactType !== "email" && contactType !== "phone") {
    throw new Error("Invalid contact type");
  }
  if (!encodedContactValue) {
    throw new Error("Contact value not specified");
  }
  const contactValue = encodedContactValue;

  function reveal(): void {
    const decodedContactValue = decodeContactValue(contactValue);
    const protocol = contactType === "email" ? "mailto" : "tel";
    anchorElement.href = `${protocol}:${decodedContactValue}`;
    anchorElement.removeEventListener("mouseenter", reveal);
    anchorElement.removeEventListener("focus", reveal);
  }

  anchorElement.addEventListener("mouseenter", reveal);
  anchorElement.addEventListener("focus", reveal);
}

const links =
  document.querySelectorAll<HTMLAnchorElement>(`a[data-contact-type]`);
links.forEach((item) => getContact(item));
