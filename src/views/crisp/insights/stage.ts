/**
 * What an enquiry looks like on the page, and where it has got to. Kept out
 * of `enquiries.tsx` because that is a client component: the server page
 * counts the stages too, and a server cannot call into a client file.
 */
import type { Arrival } from "@/lib/arrival";

export interface EnquiryView {
  id: string;
  t: number;
  name: string;
  email: string;
  organisation: string;
  hires: string;
  team: string;
  topics: string[];
  ats: string;
  note: string;
  arrival?: Arrival;
  confirm: "sent" | "failed" | "off";
  clicked?: number;
  replied?: number;
  demoAt?: string;
  outcome?: "onboarding" | "live" | "lost";
  outcomeAt?: number;
  notes: { t: number; text: string }[];
}

/** Where an enquiry has got to. What came of it wins over everything before it. */
export type Stage =
  "fresh" | "replied" | "booked" | "onboarding" | "live" | "lost";
export const stageOf = (e: EnquiryView): Stage =>
  e.outcome ?? (e.demoAt ? "booked" : e.replied ? "replied" : "fresh");
export const STAGES = [
  "fresh",
  "replied",
  "booked",
  "onboarding",
  "live",
  "lost",
] as const;
