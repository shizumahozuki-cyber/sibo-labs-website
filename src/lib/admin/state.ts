export type FormState = { status: "idle" | "saved" | "invalid" | "failed"; errors: Record<string, string>; message?: string };
export const idle: FormState = { status: "idle", errors: {} };
export type FormAction = (prev: FormState, form: FormData) => Promise<FormState>;
