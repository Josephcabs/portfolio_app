const steps = [
  {
    name: "Accessibility platform",
    detail: "Scans sites and reports what needs fixing",
  },
  { name: "API import", detail: "JavaScript brings the results in" },
  { name: "Validation", detail: "Checks the data before it's saved" },
];

const tables = ["Assets", "Findings", "Remediation tasks"];

const Connector = ({ pending = false }: { pending?: boolean }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 32"
    className="ml-6 h-8 w-4 text-accent-text"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M8 0v28" strokeDasharray={pending ? "4 4" : undefined} />
    <path d="m2 23 6 7 6-7" />
  </svg>
);

export default function IntegrationDiagram() {
  return (
    <ol>
      {steps.map(({ name, detail }) => (
        <li key={name}>
          <div className="bg-arena px-5 py-3">
            <p className="font-bold">{name}</p>
            <p className="text-base text-muted">{detail}</p>
          </div>
          <Connector />
        </li>
      ))}
      <li>
        <div className="bg-arena px-5 py-4">
          <p className="font-bold">ServiceNow data model</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {tables.map((table) => (
              <li key={table} className="bg-ringside px-3 py-2 text-base">
                {table}
              </li>
            ))}
          </ul>
        </div>
        <Connector pending />
      </li>
      <li className="border-2 border-dashed border-accent-text px-5 py-3">
        <p className="font-bold">Final activation</p>
        <p className="text-base text-muted">Still pending when I left</p>
      </li>
    </ol>
  );
}
