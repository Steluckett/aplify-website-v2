import { z } from "zod";

import { ApiError, handle } from "@/lib/api";
import { deleteEnquiry, updateEnquiry } from "@/lib/api/enquiries";
import { isSignedInToInsights } from "@/lib/api/insights-auth";

/**
 * Working an enquiry from the `/insights` page: mark it emailed back, set
 * or clear the demo's date and time, add or remove a note, or delete it.
 * Every call checks the Insights sign-in first: these are people's details.
 */

type Ctx = { params: Promise<{ id: string }> };

const idOk = (id: string) => /^[a-f0-9]{16}$/.test(id);

const patch = z
  .object({
    replied: z.boolean().optional(),
    /** "YYYY-MM-DDTHH:mm" as a date-and-time field gives it, or null to clear. */
    demoAt: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/)
      .nullable()
      .optional(),
    note: z.string().trim().min(1).max(2000).optional(),
    /** The time stamp of a note to take off. */
    removeNote: z.number().optional(),
  })
  .refine((v) => Object.values(v).some((x) => x !== undefined), "Nothing to change");

const guard = async (id: string) => {
  if (!(await isSignedInToInsights())) throw new ApiError(401, "signed_out", "Sign in again to do that.");
  if (!idOk(id)) throw new ApiError(404, "not_found", "That enquiry isn't here any more.");
};

export const PATCH = handle<Ctx>(async (req, { params }) => {
  const { id } = await params;
  await guard(id);
  const change = patch.parse(await req.json());
  const now = Date.now();
  const next = await updateEnquiry(id, (e) => ({
    ...e,
    replied: change.replied === undefined ? e.replied : change.replied ? (e.replied ?? now) : undefined,
    demoAt: change.demoAt === undefined ? e.demoAt : (change.demoAt ?? undefined),
    notes: [
      ...e.notes.filter((n) => n.t !== change.removeNote),
      ...(change.note ? [{ t: now, text: change.note }] : []),
    ],
  }));
  if (!next) throw new ApiError(404, "not_found", "That enquiry isn't here any more.");
  return { ok: true };
});

export const DELETE = handle<Ctx>(async (_req, { params }) => {
  const { id } = await params;
  await guard(id);
  await deleteEnquiry(id);
  return { ok: true };
});
