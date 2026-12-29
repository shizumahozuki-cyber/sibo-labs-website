"use client";

import { useCallback, useRef, useState } from "react";
import { deliver, type Delivery } from "./deliver";

export type Values = Record<string, string>;
export type Rule = (value: string, all: Values) => string | undefined;

export const required = (message: string): Rule => (v) => (v.trim() ? undefined : message);
export const email = (message = "Enter an email address like name@example.com."): Rule => (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? undefined : message;
export const phone = (message = "Enter a phone number with at least 7 digits."): Rule => (v) =>
  (v.match(/\d/g) ?? []).length >= 7 && /^[\d\s()+.-]+$/.test(v.trim()) ? undefined : message;
export const optional = (rule: Rule): Rule => (v, all) => (v.trim() ? rule(v, all) : undefined);
export const minLength = (n: number, message: string): Rule => (v) => (v.trim().length >= n ? undefined : message);

type Status = "idle" | "sending" | Delivery["status"];

/** Validation, focus management and honest submission states. Markup and styling stay with each site. */
export function useForm({ site, form, initial, rules }: { site: string; form: string; initial: Values; rules: Record<string, Rule[]> }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [status, setStatus] = useState<Status>("idle");
  const ref = useRef<HTMLFormElement>(null);

  const check = useCallback((name: string, all: Values) => {
    for (const rule of rules[name] ?? []) {
      const message = rule(all[name] ?? "", all);
      if (message) return message;
    }
    return undefined;
  }, [rules]);

  const set = useCallback((name: string, value: string) => {
    setValues((old) => {
      const next = { ...old, [name]: value };
      setErrors((e) => (e[name] ? { ...e, [name]: check(name, next) } : e));
      return next;
    });
  }, [check]);

  /** Spread onto an input, select or textarea. */
  const field = (name: string) => ({
    id: `${form}-${name}`,
    name,
    value: values[name] ?? "",
    onChange: (e: { target: { value: string } }) => set(name, e.target.value),
    onBlur: () => setErrors((e) => ({ ...e, [name]: values[name] ? check(name, values) : e[name] })),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${form}-${name}-error` : undefined,
  });

  /** Validates the named fields only; returns true when they pass. Moves focus to the first problem. */
  const validate = (names = Object.keys(rules)) => {
    const found: Record<string, string | undefined> = {};
    names.forEach((n) => { found[n] = check(n, values); });
    setErrors((e) => ({ ...e, ...found }));
    const first = names.find((n) => found[n]);
    if (first) requestAnimationFrame(() => document.getElementById(`${form}-${first}`)?.focus());
    return !first;
  };

  const submit = async (e?: { preventDefault(): void }, extra: Record<string, unknown> = {}) => {
    e?.preventDefault();
    if (status === "sending" || !validate()) return;
    setStatus("sending");
    setStatus((await deliver(site, form, { ...values, ...extra })).status);
  };

  const reset = () => { setValues(initial); setErrors({}); setStatus("idle"); };

  return { ref, values, set, errors, status, field, validate, submit, reset, done: status === "demo" || status === "sent" };
}
