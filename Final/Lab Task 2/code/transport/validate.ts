// All validation rules for the Transport Pass form (no JSX in this file).

export const ROUTES = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
export const SLOTS = ["7:00 AM", "8:30 AM", "10:00 AM"];

export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

// An error object only contains the fields that are wrong, so every key is optional.
export type FormErrors = Partial<Record<keyof FormValues, string>>;

export type Strength = "weak" | "medium" | "strong";

// weak: under 8 characters, medium: long enough but missing a rule, strong: passes every rule
export function getStrength(password: string): Strength {
  if (password.length < 8) return "weak";
  if (/[A-Z]/.test(password) && /\d/.test(password)) return "strong";
  return "medium";
}

export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const name = values.fullName.trim();
  if (name.length < 3 || !/^[A-Za-z ]+$/.test(name)) {
    errors.fullName = "Enter your full name (letters only)";
  }

  // 2 digits - 5 digits - 1 digit
  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    errors.studentId = "ID must look like 23-51234-1";
  }

  // some text without spaces or @, then exactly @student.aiub.edu
  if (!/^[^\s@]+@student\.aiub\.edu$/.test(values.email)) {
    errors.email = "Use your AIUB student email";
  }

  // 01, then 3-9, then 8 more digits = 11 digits
  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    errors.mobile = "Enter a valid BD mobile number";
  }

  if (!ROUTES.includes(values.route)) {
    errors.route = "Select a route";
  }

  if (!SLOTS.includes(values.slot)) {
    errors.slot = "Choose a pickup slot";
  }

  const months = Number(values.months);
  if (!Number.isInteger(months) || months < 1 || months > 6) {
    errors.months = "Months must be 1 to 6";
  }

  if (getStrength(values.password) !== "strong") {
    errors.password = "Weak password";
  }

  // An empty confirm box is also wrong, even when the password is empty too
  if (values.confirmPassword === "" || values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}
