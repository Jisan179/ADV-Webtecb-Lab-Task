import { getStrength } from "../validate";

const barClasses = {
  weak: "h-full w-1/3 rounded-full bg-red-500 transition-all",
  medium: "h-full w-2/3 rounded-full bg-yellow-400 transition-all",
  strong: "h-full w-full rounded-full bg-green-500 transition-all",
};

const labels = { weak: "Weak", medium: "Medium", strong: "Strong" };

export default function StrengthMeter({ password }: { password: string }) {
  // Nothing to measure until the student types something
  if (password === "") return null;

  const strength = getStrength(password);

  return (
    <div className="mt-2">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div className={barClasses[strength]} />
      </div>
      <p className="mt-1 text-xs text-gray-500">Strength: {labels[strength]}</p>
    </div>
  );
}
