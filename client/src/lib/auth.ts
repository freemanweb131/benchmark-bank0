/**
 * Demo banking session — only the configured login works.
 * Credentials are validated client-side for this replica; do not use for real banking.
 */

const SESSION_KEY = "benchmark_bank_session_v1";

/** Only this username/password pair can sign in */
export const VALID_USERNAME = "TyroneJJr95";
export const VALID_PASSWORD = "Johnson123$@";

export const OWNER = {
  fullName: "Tyrone Johnson",
  firstName: "Tyrone",
  lastName: "Johnson",
  initials: "TJ",
  addressLine: "624 Palm Beach Lakes Blvd",
  city: "West Palm Beach",
  state: "FL",
  zip: "33401",
  country: "United States",
  dateOfBirthDisplay: "March 15, ****",
  email: "tyrone.johnson@email.com",
  phone: "(561) 555-0195",
  ssnMasked: "***-**-0195",
  customerId: "BMK-2024-TJ95",
  occupation: "Professional",
  employer: "Johnson Holdings LLC",
} as const;

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(SESSION_KEY) === "1";
}

export function login(username: string, password: string): boolean {
  const u = username.trim();
  const p = password;
  if (u === VALID_USERNAME && p === VALID_PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, "1");
    return true;
  }
  return false;
}

export function logout(): void {
  sessionStorage.removeItem(SESSION_KEY);
}
