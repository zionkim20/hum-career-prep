import { Metadata } from "next";
import InterviewPrepContent from "./InterviewPrepContent";

export const metadata: Metadata = {
  title: "Practice Your Interview | HUM Career Prep",
  description:
    "The real questions HUM families and recruiters ask — with guidance on what strong answers look like.",
};

export default function InterviewPrepPage() {
  return <InterviewPrepContent />;
}
