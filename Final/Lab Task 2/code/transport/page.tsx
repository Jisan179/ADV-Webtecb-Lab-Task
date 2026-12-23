"use client";

import { useEffect, useState } from "react";
import FormField from "./components/FormField";
import PassCard, { type Application } from "./components/PassCard";
import StrengthMeter from "./components/StrengthMeter";
import { ROUTES, SLOTS, validate, type FormValues } from "./validate";

const STORAGE_KEY = "transport-application";

const emptyValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

type Touched = Partial<Record<keyof FormValues, boolean>>;

const allTouched: Touched = {
  fullName: true,
  studentId: true,
  email: true,
  mobile: true,
  route: true,
  slot: true,
  months: true,
  password: true,
  confirmPassword: true,
  terms: true,
};

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [touched, setTouched] = useState<Touched>({});
  const [application, setApplication] = useState<Application | null>(null);

  // Calculated on every render, so the errors always match what is typed
  const errors = validate(values);
  const errorCount = Object.keys(errors).length;
  const anyTouched = Object.keys(touched).length > 0;

  // localStorage only exists in the browser, so it is read after the first render
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved) setApplication(JSON.parse(saved));
  }, []);

  function handleChange(field: keyof FormValues, value: string | boolean) {
    setValues((old) => ({ ...old, [field]: value }));
  }

  function handleBlur(field: keyof FormValues) {
    setTouched((old) => ({ ...old, [field]: true }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched(allTouched);
    if (Object.keys(validate(values)).length > 0) return;

    const newApplication: Application = {
      fullName: values.fullName.trim(),
      studentId: values.studentId,
      route: values.route,
      slot: values.slot,
      months: Number(values.months),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newApplication));
    setApplication(newApplication);
  }

  function handleReset() {
    localStorage.removeItem(STORAGE_KEY);
    setValues(emptyValues);
    setTouched({});
    setApplication(null);
  }

  // The props that every FormField needs
  function fieldProps(name: Exclude<keyof FormValues, "terms">) {
    return {
      name,
      value: values[name],
      error: errors[name],
      touched: touched[name],
      onChange: (value: string) => handleChange(name, value),
      onBlur: () => handleBlur(name),
    };
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      {application ? (
        <PassCard application={application} onReset={handleReset} />
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full max-w-3xl rounded-2xl bg-white p-6 shadow-lg sm:p-8"
        >
          <h1 className="text-2xl font-bold">AIUB Transport Pass</h1>
          <p className="mt-1 text-sm text-gray-600">
            Apply for a monthly bus pass (1500 Tk per month).
          </p>

          <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-2 md:grid-cols-2">
            <FormField label="Full Name" placeholder="Rahim Uddin" {...fieldProps("fullName")} />
            <FormField label="Student ID" placeholder="23-51234-1" {...fieldProps("studentId")} />
            <FormField
              label="AIUB Email"
              type="email"
              placeholder="name@student.aiub.edu"
              {...fieldProps("email")}
            />
            <FormField
              label="Mobile"
              type="tel"
              placeholder="01712345678"
              {...fieldProps("mobile")}
            />
            <FormField label="Route" options={ROUTES} {...fieldProps("route")} />
            <FormField label="Months" type="number" placeholder="1 to 6" {...fieldProps("months")} />
            <FormField label="Password" type="password" {...fieldProps("password")}>
              <StrengthMeter password={values.password} />
            </FormField>
            <FormField
              label="Confirm Password"
              type="password"
              {...fieldProps("confirmPassword")}
            />

            <fieldset
              onBlur={(e) => {
                // Moving between two radios of this group is not leaving the field
                if (!e.currentTarget.contains(e.relatedTarget)) handleBlur("slot");
              }}
            >
              <legend className="mb-1 text-sm font-medium text-gray-700">Pickup Slot</legend>
              <div
                className={
                  !touched.slot
                    ? "flex flex-wrap gap-4 rounded-lg border border-gray-300 px-3 py-2"
                    : errors.slot
                      ? "flex flex-wrap gap-4 rounded-lg border border-red-500 px-3 py-2"
                      : "flex flex-wrap gap-4 rounded-lg border border-green-500 px-3 py-2"
                }
              >
                {SLOTS.map((slot) => (
                  <label key={slot} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="slot"
                      value={slot}
                      checked={values.slot === slot}
                      onChange={() => handleChange("slot", slot)}
                      className="accent-blue-600"
                    />
                    {slot}
                  </label>
                ))}
              </div>
              <p className="mt-1 min-h-5 text-sm text-red-600">{touched.slot && errors.slot}</p>
            </fieldset>

            <div>
              <p className="mb-1 text-sm font-medium text-gray-700">Terms</p>
              <label
                className={
                  !touched.terms
                    ? "flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2"
                    : errors.terms
                      ? "flex items-center gap-2 rounded-lg border border-red-500 px-3 py-2"
                      : "flex items-center gap-2 rounded-lg border border-green-500 px-3 py-2"
                }
              >
                <input
                  type="checkbox"
                  name="terms"
                  checked={values.terms}
                  onChange={(e) => handleChange("terms", e.target.checked)}
                  onBlur={() => handleBlur("terms")}
                  className="accent-blue-600"
                />
                I accept the transport rules
              </label>
              <p className="mt-1 min-h-5 text-sm text-red-600">{touched.terms && errors.terms}</p>
            </div>
          </div>

          <p className="mt-2 min-h-5 text-sm text-red-600">
            {anyTouched &&
              errorCount > 0 &&
              (errorCount === 1
                ? "1 field needs attention"
                : errorCount + " fields need attention")}
          </p>

          <button
            type="submit"
            disabled={errorCount > 0}
            className="mt-2 w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Apply
          </button>
        </form>
      )}
    </main>
  );
}
