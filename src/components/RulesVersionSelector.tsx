export type RulesVersion = "2014" | "2024";

export default function RulesVersionSelector({
  value,
  onChange,
  disabledVersions = [],
  disabledReason,
}: {
  value: RulesVersion;
  onChange: (version: RulesVersion) => void;
  disabledVersions?: readonly RulesVersion[];
  disabledReason?: string;
}) {
  return (
    <div className="rules-version-selector">
      <span>Version des règles</span>
      <div role="group" aria-label="Version des règles">
        {(["2014", "2024"] as const).map((version) => (
          <button
            type="button"
            key={version}
            disabled={disabledVersions.includes(version)}
            title={
              disabledVersions.includes(version) ? disabledReason : undefined
            }
            aria-pressed={value === version}
            className={value === version ? "rules-version-active" : ""}
            onClick={() => onChange(version)}
          >
            {version}
          </button>
        ))}
      </div>
    </div>
  );
}
