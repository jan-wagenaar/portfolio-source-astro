function getInitialState(): number {
  let state = 0x811c9dc5;
  const seed = import.meta.env.PUBLIC_CONTACT_MASK_SEED;

  if (!seed) {
    throw new Error(
      "Missing required environment variable: PUBLIC_CONTACT_MASK_SEED",
    );
  }

  for (const character of seed) {
    state = Math.imul(state ^ character.charCodeAt(0), 0x01000193);
  }

  return state >>> 0;
}

function transform(bytes: Uint8Array): Uint8Array {
  let state = getInitialState();

  return bytes.map((byte) => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return byte ^ (state & 0xff);
  });
}

export function encodeContactValue(value: string): string {
  return Array.from(transform(new TextEncoder().encode(value)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export function decodeContactValue(encodedValue: string): string {
  if (!/^(?:[0-9a-f]{2})*$/i.test(encodedValue)) {
    throw new Error("Invalid encoded contact value");
  }

  const bytes = Uint8Array.from(encodedValue.match(/.{2}/g) ?? [], (byte) =>
    Number.parseInt(byte, 16),
  );
  return new TextDecoder().decode(transform(bytes));
}
