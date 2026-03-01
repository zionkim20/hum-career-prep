import "@testing-library/jest-dom/jest-globals";
import { render, screen, fireEvent } from "@testing-library/react";
import { ChecklistClient } from "@/app/prep/checklist-client";
import type { ChecklistStep, StepStatus } from "@/lib/checklist";
import { CHECKLIST_STEPS } from "@/lib/checklist";

// Mock next/image
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: Record<string, unknown>) => {
    const { fill, priority, ...rest } = props;
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...rest} />;
  },
}));

function buildSteps(
  checklistProgress: Record<string, string> = {}
): Array<ChecklistStep & { status: StepStatus; isActive: boolean }> {
  const completedKeys = Object.entries(checklistProgress)
    .filter(([, v]) => v === "completed")
    .map(([k]) => k);

  let firstIncomplete = 1;
  for (let i = 1; i <= 8; i++) {
    if (!completedKeys.includes(`step_${i}`)) {
      firstIncomplete = i;
      break;
    }
  }

  return CHECKLIST_STEPS.map((step) => {
    const key = `step_${step.number}`;
    const raw = checklistProgress[key];
    let status: StepStatus = "not_started";
    if (raw === "completed") status = "completed";
    else if (raw === "in_progress") status = "in_progress";
    return {
      ...step,
      status,
      isActive: step.number === firstIncomplete,
    };
  });
}

const defaultProps = {
  firstName: "Maria",
  initials: "MR",
  profileSlug: "maria-rodriguez",
  locationCity: "Miami",
  locationState: "FL",
  completedCount: 0,
  progressPercent: 0,
  steps: buildSteps(),
  backgroundCategory: "transferable",
  yearsExperience: 4,
};

describe("ChecklistClient", () => {
  it("renders the personalized greeting", () => {
    render(<ChecklistClient {...defaultProps} />);
    expect(
      screen.getByText(/Maria, let's get you hired/i)
    ).toBeInTheDocument();
  });

  it("renders all 8 step titles", () => {
    render(<ChecklistClient {...defaultProps} />);
    expect(
      screen.getByText("Build Your Professional Profile")
    ).toBeInTheDocument();
    expect(screen.getByText("Understand the Role")).toBeInTheDocument();
    expect(
      screen.getByText("Discover Your Transferable Skills")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Prepare Your References")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Practice Your Interview")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Clean Up Your Online Presence")
    ).toBeInTheDocument();
    expect(screen.getByText("Know Your Worth")).toBeInTheDocument();
    expect(
      screen.getByText("Get Your Certifications Ready")
    ).toBeInTheDocument();
  });

  it("shows 0% ready and 0 of 8 steps when no progress", () => {
    render(<ChecklistClient {...defaultProps} />);
    expect(screen.getByText("0% ready")).toBeInTheDocument();
    expect(screen.getByText("0 of 8 steps")).toBeInTheDocument();
  });

  it("shows correct progress with completed steps", () => {
    const props = {
      ...defaultProps,
      completedCount: 2,
      progressPercent: 25,
      steps: buildSteps({
        step_1: "completed",
        step_2: "completed",
      }),
    };
    render(<ChecklistClient {...props} />);
    expect(screen.getByText("25% ready")).toBeInTheDocument();
    expect(screen.getByText("2 of 8 steps")).toBeInTheDocument();
  });

  it("shows Complete badges for completed steps", () => {
    const props = {
      ...defaultProps,
      completedCount: 2,
      progressPercent: 25,
      steps: buildSteps({
        step_1: "completed",
        step_2: "completed",
      }),
    };
    render(<ChecklistClient {...props} />);
    const completeBadges = screen.getAllByText("Complete");
    expect(completeBadges).toHaveLength(2);
  });

  it("renders the location in the hero", () => {
    render(<ChecklistClient {...defaultProps} />);
    expect(
      screen.getByText(/House Managers in Miami, FL earn/)
    ).toBeInTheDocument();
  });

  it("shows Diana career advisor section", () => {
    render(<ChecklistClient {...defaultProps} />);
    expect(screen.getByText("Diana")).toBeInTheDocument();
    expect(
      screen.getByText("Your HUM career advisor")
    ).toBeInTheDocument();
  });

  it("shows the halfway milestone", () => {
    render(<ChecklistClient {...defaultProps} />);
    expect(screen.getByText("Halfway there")).toBeInTheDocument();
  });

  it("renders the bottom CTA section", () => {
    render(<ChecklistClient {...defaultProps} />);
    expect(screen.getByText("What happens next?")).toBeInTheDocument();
    expect(screen.getByText("Your profile is yours")).toBeInTheDocument();
  });

  it("expands step content on click", () => {
    render(<ChecklistClient {...defaultProps} />);

    const step4 = screen.getByText("Prepare Your References");
    fireEvent.click(step4);

    expect(screen.getByText(/2x more callbacks/)).toBeInTheDocument();
  });

  it("uses personalized background label", () => {
    render(<ChecklistClient {...defaultProps} />);
    expect(
      screen.getByText(/your childcare experience/)
    ).toBeInTheDocument();
  });

  it("renders HUM navigation", () => {
    render(<ChecklistClient {...defaultProps} />);
    expect(screen.getByText("HUM")).toBeInTheDocument();
    expect(screen.getByText("My Profile")).toBeInTheDocument();
    expect(screen.getByText("MR")).toBeInTheDocument();
  });
});
