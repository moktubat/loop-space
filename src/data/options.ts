import { careers } from "./career";

/** Derived from career data so the apply form always matches open roles. */
export const JOB_POSITIONS = careers.map((job) => job.title);

export const CONTACT_SUBJECTS = ["Support", "Sales", "General", "Other"];