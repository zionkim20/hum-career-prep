import {
  CHECKLIST_STEPS,
  getStepStatus,
  getCompletedCount,
  getFirstIncompleteStep,
} from "@/lib/checklist";

describe("checklist utilities", () => {
  describe("CHECKLIST_STEPS", () => {
    it("has exactly 8 steps", () => {
      expect(CHECKLIST_STEPS).toHaveLength(8);
    });

    it("has sequential step numbers 1-8", () => {
      const numbers = CHECKLIST_STEPS.map((s) => s.number);
      expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    });

    it("every step has required fields", () => {
      for (const step of CHECKLIST_STEPS) {
        expect(step.title).toBeTruthy();
        expect(step.description).toBeTruthy();
        expect(step.href).toBeTruthy();
        expect(step.ctaLabel).toBeTruthy();
      }
    });
  });

  describe("getStepStatus", () => {
    it("returns completed for completed steps", () => {
      const progress = { step_1: "completed", step_2: "in_progress" };
      expect(getStepStatus(1, progress)).toBe("completed");
    });

    it("returns in_progress for in_progress steps", () => {
      const progress = { step_1: "completed", step_2: "in_progress" };
      expect(getStepStatus(2, progress)).toBe("in_progress");
    });

    it("returns not_started for missing steps", () => {
      const progress = { step_1: "completed" };
      expect(getStepStatus(3, progress)).toBe("not_started");
    });

    it("returns not_started for empty progress", () => {
      expect(getStepStatus(1, {})).toBe("not_started");
    });
  });

  describe("getCompletedCount", () => {
    it("returns 0 for empty progress", () => {
      expect(getCompletedCount({})).toBe(0);
    });

    it("counts only completed steps", () => {
      const progress = {
        step_1: "completed",
        step_2: "completed",
        step_3: "in_progress",
        step_4: "not_started",
      };
      expect(getCompletedCount(progress)).toBe(2);
    });

    it("returns 8 when all steps are completed", () => {
      const progress: Record<string, string> = {};
      for (let i = 1; i <= 8; i++) {
        progress[`step_${i}`] = "completed";
      }
      expect(getCompletedCount(progress)).toBe(8);
    });
  });

  describe("getFirstIncompleteStep", () => {
    it("returns 1 for empty progress", () => {
      expect(getFirstIncompleteStep({})).toBe(1);
    });

    it("returns the first incomplete step number", () => {
      const progress = { step_1: "completed", step_2: "completed" };
      expect(getFirstIncompleteStep(progress)).toBe(3);
    });

    it("returns 8 when all steps are completed", () => {
      const progress: Record<string, string> = {};
      for (let i = 1; i <= 8; i++) {
        progress[`step_${i}`] = "completed";
      }
      expect(getFirstIncompleteStep(progress)).toBe(8);
    });

    it("skips in_progress steps", () => {
      const progress = {
        step_1: "completed",
        step_2: "in_progress",
      };
      expect(getFirstIncompleteStep(progress)).toBe(2);
    });
  });
});
