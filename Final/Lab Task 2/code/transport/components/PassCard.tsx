const FEE_PER_MONTH = 1500;

// Only what the card needs; the password is never part of it
export type Application = {
  fullName: string;
  studentId: string;
  route: string;
  slot: string;
  months: number;
};

type PassCardProps = {
  application: Application;
  onReset: () => void;
};

export default function PassCard({ application, onReset }: PassCardProps) {
  const rows = [
    { label: "Name", value: application.fullName },
    { label: "Student ID", value: application.studentId },
    { label: "Route", value: application.route },
    { label: "Pickup Slot", value: application.slot },
    { label: "Months", value: application.months },
  ];

  return (
    <div className="w-full max-w-md rounded-b-md border-t-6 border-green-600 bg-white p-6 shadow-md">
      <h1 className="text-xl font-semibold">Transport Pass</h1>
      <p className="mt-1 text-sm text-gray-600">Your application has been accepted.</p>

      <dl className="mt-5 space-y-2">
        {rows.map((row) => (
          <div key={row.label} className="flex">
            <dt className="w-32 text-gray-600">{row.label}:</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
        <div className="mt-4 flex border-t border-gray-300 pt-4 text-lg font-bold">
          <dt className="w-32">Total Fee:</dt>
          <dd>{application.months * FEE_PER_MONTH} Tk</dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={onReset}
        className="mt-5 cursor-pointer rounded border border-gray-400 px-4 py-2 text-sm hover:bg-gray-100"
      >
        Apply again
      </button>
    </div>
  );
}
