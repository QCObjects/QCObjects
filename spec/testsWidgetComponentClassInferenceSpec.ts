#!/usr/bin/env node
/* eslint-disable no-undef */
import { Component, CONFIG, Package } from "../src/QCObjects";
import { _inferWidgetComponentClassName_ } from "../src/WidgetsFactory";

describe("smart widget componentClass inference", () => {
  it("uses a registered PascalCase class name derived from the widget tag", () => {
    class StudioEditor extends Component {}
    Package("com.qcobjects.tests.widgets", [StudioEditor]);

    expect(_inferWidgetComponentClassName_("studio-editor")).toBe("StudioEditor");
  });

  it("falls back to base Component when the inferred class is not registered", () => {
    expect(_inferWidgetComponentClassName_("layout-basic")).toBe("Component");
    expect(_inferWidgetComponentClassName_("octocat-icon")).toBe("Component");
  });

  it("does not infer acronym capitalization not present in the widget tag", () => {
    class GitHubGrid extends Component {}
    Package("com.qcobjects.tests.acronyms", [GitHubGrid]);

    expect(_inferWidgetComponentClassName_("github-grid")).toBe("Component");
  });

  it("keeps widget componentClass inference disabled by default", () => {
    expect(CONFIG.get("inferWidgetsComponentClassNames", false)).toBeFalse();
  });
});
