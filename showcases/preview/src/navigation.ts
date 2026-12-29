import { useMemo } from "react";
import { go, usePath } from "./route";

/** Stands in for next/navigation. */
export const usePathname = () => usePath();
export const useRouter = () => useMemo(() => ({ push: go, replace: go, back: () => history.back(), refresh() {}, prefetch() {} }), []);
export class NotFound extends Error {}
export function notFound(): never { throw new NotFound("not found"); }
