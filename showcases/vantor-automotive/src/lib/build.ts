import { BUILD_KEY, type Build } from "@/data/cars";

/** The chosen car travels to the inquiry page in session storage. It never leaves the browser. */
export const saveBuild = (b: Build) => { try { sessionStorage.setItem(BUILD_KEY, JSON.stringify(b)); } catch { /* private mode: the inquiry page starts with the defaults */ } };
export const readBuild = (): Build | null => { try { return JSON.parse(sessionStorage.getItem(BUILD_KEY) ?? "null"); } catch { return null; } };
