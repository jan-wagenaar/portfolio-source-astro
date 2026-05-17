import { expect } from "vitest";

/**
 * Custom snapshot serializer that strips Astro dev-mode source-mapping attributes
 * (`data-astro-source-file` and `data-astro-source-loc`) from HTML strings before
 * they are written to / compared against snapshot files.
 *
 * These attributes contain absolute paths to the source files on the developer's
 * machine (e.g. `C:/Users/Jan/…` or `/home/runner/…`), which makes snapshots
 * non-portable across machines and CI environments.
 *
 * Registered globally here so every test file in the project benefits automatically
 * – no per-file changes needed.
 */
expect.addSnapshotSerializer({
  test(val) {
    return (
      typeof val === "string" && val.includes("data-astro-source-file=")
    );
  },
  print(val) {
    const cleaned = (val as string).replace(
      /\s*data-astro-source-(?:file|loc)="[^"]*"/g,
      "",
    );
    return `"${cleaned}"`;
  },
});
