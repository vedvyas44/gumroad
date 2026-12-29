import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ALLOWED_EXTENSIONS } from "$app/utils/file";

import { FileKindIcon } from "$app/components/FileRowContent";

const iconFor = (extension: string | null) => renderToStaticMarkup(<FileKindIcon extension={extension} />);

describe("FileKindIcon", () => {
  it.each(ALLOWED_EXTENSIONS.map((extension) => extension.toUpperCase()))(
    "shows the image icon for %s",
    (extension) => {
      expect(iconFor(extension)).toBe(iconFor("PNG"));
    },
  );

  it("shows a different icon for a document than for an image", () => {
    expect(iconFor("PDF")).not.toBe(iconFor("PNG"));
  });
});
