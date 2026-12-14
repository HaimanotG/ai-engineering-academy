import { createElement, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Comparison, ComparisonPanel } from "./index";

function panel(label: string, children: ReactNode) {
  return createElement(ComparisonPanel, { label, children });
}

describe("Comparison", () => {
  it("renders two labelled panels with a direction badge", () => {
    const html = renderToString(
      createElement(Comparison, {
        title: "Typing",
        leftLabel: "TypeScript",
        rightLabel: "Python",
        children: [
          panel("TypeScript", "Static shapes checked before run."),
          panel("Python", "Annotations checked by pyright."),
        ],
      }),
    );

    expect(html).toContain("TypeScript → Python");
    expect(html).toContain("Static shapes checked before run.");
    expect(html).toContain("Annotations checked by pyright.");
  });

  it("works for the FastAPI vs Laravel contrast with a default title", () => {
    const html = renderToString(
      createElement(Comparison, {
        leftLabel: "FastAPI",
        rightLabel: "Laravel",
        children: [
          panel("FastAPI", "Depends declares the dependency."),
          panel("Laravel", "The container resolves the binding."),
        ],
      }),
    );

    expect(html).toContain("Side by side");
    expect(html).toContain("FastAPI → Laravel");
  });
});
