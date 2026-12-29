/** Carries what a visitor already told us into the appointment form. Stays in their own browser. */
export type Visit = { service?: string; tooth?: string; feeling?: string; part?: string; dentist?: string };
const KEY = "novacare-visit";
export function rememberVisit(v: Visit) { try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage can be blocked; the form still works */ } }
export function takeVisit(): Visit { try { const v = JSON.parse(sessionStorage.getItem(KEY) ?? "{}"); sessionStorage.removeItem(KEY); return v; } catch { return {}; } }
