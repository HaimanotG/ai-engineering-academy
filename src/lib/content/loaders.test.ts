import { describe, expect, it } from "vitest";
import {
  assessments,
  availableLessons,
  cheatsheets,
  getAssessment,
  getCheatsheet,
  getHandbook,
  getLab,
  getLabBody,
  getLesson,
  getReferenceEntry,
  handbooks,
  labs,
  modules,
  referenceEntries,
  stages,
} from "@/lib/content/loaders";

const FIRST_STAGE = "python-foundations";
const FIRST_MODULE = "execution-model-and-tooling";
const FIRST_LESSON = "interpreter-and-bytecode";
const SECOND_LESSON = "imports-and-packaging";

describe("course structure", () => {
  it("loads every stage and its modules", () => {
    expect(stages).toHaveLength(6);
    expect(modules).toHaveLength(22);

    for (const stage of stages) {
      const stageModules = modules.filter((module) => module.stageSlug === stage.slug);
      expect(stageModules.length).toBeGreaterThan(0);
      expect(stage.moduleSlugs.sort()).toEqual(stageModules.map((module) => module.slug).sort());
    }
  });

  it("resolves every lesson, with a body exactly when one is authored", () => {
    for (const module of modules) {
      for (const lesson of module.lessons) {
        const resolved = getLesson(module.stage.slug, module.slug, lesson.slug);

        expect(resolved, `${module.slug}/${lesson.slug}`).toBeDefined();
        if (lesson.status === "available") {
          expect(resolved?.body, `${module.slug}/${lesson.slug} body`).toBeDefined();
        } else if (!lesson.file) {
          expect(resolved?.body, `${module.slug}/${lesson.slug} outline body`).toBeUndefined();
        }
      }
    }
  });

  it("returns undefined for an unknown module or stage", () => {
    expect(getLesson(FIRST_STAGE, "not-a-module", "not-a-lesson")).toBeUndefined();
    expect(getLesson("not-a-stage", FIRST_MODULE, FIRST_LESSON)).toBeUndefined();
  });

  it("links each lesson to its neighbours", () => {
    const first = getLesson(FIRST_STAGE, FIRST_MODULE, FIRST_LESSON);
    const second = getLesson(FIRST_STAGE, FIRST_MODULE, SECOND_LESSON);

    expect(first?.prev).toBeUndefined();
    expect(first?.next?.href).toContain(SECOND_LESSON);
    expect(second?.prev?.href).toContain(FIRST_LESSON);
  });

  it("keeps the lazy lesson body identity stable across calls", () => {
    const entry = availableLessons()[0];
    if (!entry) {
      // Skeleton state: no lesson bodies authored yet. The identity
      // guarantee is exercised as soon as Module 01 is published.
      expect(getLesson(FIRST_STAGE, FIRST_MODULE, FIRST_LESSON)?.body).toBeUndefined();
      return;
    }
    const first = getLesson(entry.module.stage.slug, entry.module.slug, entry.lesson.slug);
    const second = getLesson(entry.module.stage.slug, entry.module.slug, entry.lesson.slug);

    expect(first?.body).toBeDefined();
    expect(second?.body).toBe(first?.body);
  });
});

describe("labs", () => {
  it("loads metadata for every lab, with bodies for available labs", () => {
    expect(labs).toHaveLength(11);

    for (const lab of labs) {
      expect(getLab(lab.slug)).toBe(lab);
      if (lab.status === "available") {
        expect(getLabBody(lab), `${lab.slug} body`).toBeDefined();
        expect(getLabBody(lab), `${lab.slug} stable body`).toBe(getLabBody(lab));
      } else {
        expect(getLabBody(lab), `${lab.slug} outline body`).toBeUndefined();
      }
    }
  });
});

describe("reference library", () => {
  it("loads the four handbooks", () => {
    expect(handbooks.map((handbook) => handbook.slug)).toEqual([
      "python",
      "fastapi",
      "llm-agents",
      "ai-production",
    ]);
    expect(getHandbook("python")?.title).toContain("Python");
  });

  it("resolves every reference entry, with a body exactly when authored", () => {
    expect(referenceEntries).toHaveLength(30);

    for (const entry of referenceEntries) {
      const resolved = getReferenceEntry(entry.handbookSlug, entry.slug);
      expect(resolved?.entry.id).toBe(entry.id);
      if (entry.status === "available") {
        expect(resolved?.body, `${entry.handbookSlug}/${entry.slug} body`).toBeDefined();
      } else {
        expect(resolved?.body, `${entry.handbookSlug}/${entry.slug} outline body`).toBeUndefined();
      }
    }
  });

  it("resolves every cheat sheet, with a body exactly when authored", () => {
    expect(cheatsheets).toHaveLength(5);

    for (const sheet of cheatsheets) {
      const resolved = getCheatsheet(sheet.slug);
      expect(resolved?.sheet.id).toBe(sheet.id);
      if (sheet.status === "available") {
        expect(resolved?.body, `${sheet.slug} body`).toBeDefined();
      } else {
        expect(resolved?.body, `${sheet.slug} outline body`).toBeUndefined();
      }
    }
  });
});

describe("assessments", () => {
  it("loads all six stage assessments", () => {
    expect(assessments).toHaveLength(6);
  });

  it("resolves the stage assessments by id", () => {
    expect(getAssessment("stage-1-assessment")?.stageSlug).toBe("python-foundations");
    expect(getAssessment("stage-6-assessment")?.stageSlug).toBe("production");
    for (const assessment of assessments) {
      if (assessment.status === "available") {
        expect(assessment.questions.length).toBeGreaterThan(0);
      }
    }
  });
});
