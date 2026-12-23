import { useState } from "react";

type FormFieldProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  error?: string;
  touched?: boolean;
  placeholder?: string;
  options?: string[]; // when given, a <select> is shown instead of an <input>
  onChange: (value: string) => void;
  onBlur: () => void;
  children?: React.ReactNode; // extra content under the input (strength meter)
};

// Full class names for each state, so Tailwind can find them in the source code
const inputClasses = {
  normal:
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500",
  error:
    "w-full rounded-lg border border-red-500 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-red-500",
  valid:
    "w-full rounded-lg border border-green-500 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500",
};

export default function FormField({
  label,
  name,
  type = "text",
  value,
  error,
  touched,
  placeholder,
  options,
  onChange,
  onBlur,
  children,
}: FormFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  // Before the field has been left once it always looks normal
  const state = !touched ? "normal" : error ? "error" : "valid";
  const showError = state === "error";
  const errorId = name + "-error";

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>

      {options ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={showError}
          aria-describedby={showError ? errorId : undefined}
          className={inputClasses[state]}
        >
          <option value="">-- Choose one --</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <div className="relative">
          <input
            id={name}
            name={name}
            type={type === "password" && showPassword ? "text" : type}
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            aria-invalid={showError}
            aria-describedby={showError ? errorId : undefined}
            className={inputClasses[state]}
          />
          {type === "password" && (
            <button
              type="button"
              // Keep the focus in the input, so clicking the eye does not count as leaving the field
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 cursor-pointer px-3 text-gray-500 hover:text-gray-700"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-none stroke-current stroke-2"
                aria-hidden="true"
              >
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
                {/* The line across the eye means the password is visible and a click hides it */}
                {showPassword && <path d="M4 4l16 16" />}
              </svg>
            </button>
          )}
        </div>
      )}

      {/* min-h-5 keeps one empty line, so the form does not move when an error appears */}
      <p id={errorId} className="mt-1 min-h-5 text-sm text-red-600">
        {showError && error}
      </p>

      {children}
    </div>
  );
}
