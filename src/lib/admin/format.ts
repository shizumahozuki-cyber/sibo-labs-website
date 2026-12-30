import { currency, timeZone } from "@/data/admin";

const day = new Intl.DateTimeFormat("en-PH", { timeZone, day: "numeric", month: "short", year: "numeric" });
const moment = new Intl.DateTimeFormat("en-PH", { timeZone, day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
const cash = new Intl.NumberFormat("en-PH", { style: "currency", currency, maximumFractionDigits: 2, minimumFractionDigits: 0 });

export const formatDay = (d: Date) => day.format(d);
export const formatMoment = (d: Date) => moment.format(d);
/** For plain dates such as "2027-01-31", which have no time zone. */
export const formatDate = (iso: string | null) => (iso ? day.format(new Date(`${iso}T12:00:00+08:00`)) : null);
export const formatMoney = (value: string | null) => (value === null ? null : cash.format(Number(value)));
/** Today as "2027-01-31" where the business is. */
export const today = () => new Intl.DateTimeFormat("en-CA", { timeZone }).format(new Date());
