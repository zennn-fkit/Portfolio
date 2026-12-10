export type DiagramKind = "ospf" | "snmp" | "cloud" | "qos" | "subnet" | "web";

interface NetworkDiagramProps {
  kind: DiagramKind;
  className?: string;
}

export function NetworkDiagram({
  kind,
  className = "h-12 w-full",
}: NetworkDiagramProps) {
  switch (kind) {
    case "ospf":
      return (
        <svg
          viewBox="0 0 160 56"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line
            x1="28"
            y1="28"
            x2="80"
            y2="13"
            stroke="var(--accent-signal)"
            strokeWidth="1.6"
          />
          <line
            x1="28"
            y1="28"
            x2="80"
            y2="43"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <line
            x1="80"
            y1="13"
            x2="132"
            y2="28"
            stroke="var(--accent-signal)"
            strokeWidth="1.6"
          />
          <line
            x1="80"
            y1="43"
            x2="132"
            y2="28"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <line
            x1="80"
            y1="13"
            x2="80"
            y2="43"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <circle
            cx="28"
            cy="28"
            r="6"
            fill="var(--surface-card)"
            stroke="var(--text-primary)"
            strokeWidth="1.5"
          />
          <circle
            cx="80"
            cy="13"
            r="6"
            fill="var(--surface-card)"
            stroke="var(--accent-signal)"
            strokeWidth="1.8"
          />
          <circle
            cx="80"
            cy="43"
            r="6"
            fill="var(--surface-card)"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
          />
          <circle
            cx="132"
            cy="28"
            r="6"
            fill="var(--surface-card)"
            stroke="var(--text-primary)"
            strokeWidth="1.5"
          />
          <text
            x="12"
            y="30.5"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="6.5"
            fill="var(--text-secondary)"
          >
            R1
          </text>
          <text
            x="80"
            y="5.5"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="6"
            fill="var(--accent-signal)"
          >
            AREA 0
          </text>
          <text
            x="148"
            y="30.5"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="6.5"
            fill="var(--text-secondary)"
          >
            R2
          </text>
        </svg>
      );

    case "snmp":
      return (
        <svg
          viewBox="0 0 160 56"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line
            x1="12"
            y1="18"
            x2="148"
            y2="18"
            stroke="var(--border-strong)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="12"
            y1="44"
            x2="148"
            y2="44"
            stroke="var(--border-hairline)"
            strokeWidth="1"
          />
          <polyline
            points="12,38 30,36 46,24 62,33 78,28 96,15 112,30 128,27 144,22"
            stroke="var(--accent-signal)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="96" cy="15" r="3.5" fill="var(--accent-signal)" />
          <circle cx="144" cy="22" r="3" fill="var(--text-primary)" />
          <text
            x="12"
            y="12"
            textAnchor="start"
            fontFamily="var(--font-mono), monospace"
            fontSize="6.5"
            fill="var(--text-secondary)"
          >
            RTT
          </text>
          <text
            x="148"
            y="53"
            textAnchor="end"
            fontFamily="var(--font-mono), monospace"
            fontSize="6.5"
            fill="var(--accent-signal)"
          >
            SNMP
          </text>
        </svg>
      );

    case "cloud":
      return (
        <svg
          viewBox="0 0 160 56"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="14"
            y="18"
            width="28"
            height="20"
            rx="4"
            fill="var(--surface-card)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <rect
            x="66"
            y="14"
            width="28"
            height="28"
            rx="5"
            fill="var(--surface-card)"
            stroke="var(--accent-signal)"
            strokeWidth="1.6"
          />
          <rect
            x="118"
            y="10"
            width="28"
            height="15"
            rx="4"
            fill="var(--surface-card)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <rect
            x="118"
            y="31"
            width="28"
            height="15"
            rx="4"
            fill="var(--surface-card)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <line
            x1="42"
            y1="28"
            x2="66"
            y2="28"
            stroke="var(--accent-signal)"
            strokeWidth="1.5"
          />
          <line
            x1="94"
            y1="23"
            x2="118"
            y2="17"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <line
            x1="94"
            y1="33"
            x2="118"
            y2="39"
            stroke="var(--accent-signal)"
            strokeWidth="1.4"
          />
          <text
            x="28"
            y="30"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="6.5"
            fill="var(--text-secondary)"
          >
            CLI
          </text>
          <text
            x="80"
            y="30"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="6.5"
            fill="var(--accent-signal)"
          >
            EDGE
          </text>
          <text
            x="132"
            y="40.5"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="6.5"
            fill="var(--text-secondary)"
          >
            DNS
          </text>
        </svg>
      );

    case "qos":
      return (
        <svg
          viewBox="0 0 160 56"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="14"
            y="11"
            width="132"
            height="8"
            rx="4"
            fill="var(--surface-card)"
            stroke="var(--border-hairline)"
          />
          <rect
            x="14"
            y="11"
            width="98"
            height="8"
            rx="4"
            fill="var(--accent-signal)"
          />
          <rect
            x="14"
            y="25"
            width="132"
            height="8"
            rx="4"
            fill="var(--surface-card)"
            stroke="var(--border-hairline)"
          />
          <rect
            x="14"
            y="25"
            width="68"
            height="8"
            rx="4"
            fill="var(--text-primary)"
            opacity="0.72"
          />
          <rect
            x="14"
            y="39"
            width="132"
            height="8"
            rx="4"
            fill="var(--surface-card)"
            stroke="var(--border-hairline)"
          />
          <rect
            x="14"
            y="39"
            width="36"
            height="8"
            rx="4"
            fill="var(--text-secondary)"
            opacity="0.55"
          />
          <text
            x="146"
            y="8"
            textAnchor="end"
            fontFamily="var(--font-mono), monospace"
            fontSize="6"
            fill="var(--accent-signal)"
          >
            VOIP
          </text>
          <text
            x="146"
            y="54.5"
            textAnchor="end"
            fontFamily="var(--font-mono), monospace"
            fontSize="6"
            fill="var(--text-secondary)"
          >
            HTB
          </text>
        </svg>
      );

    case "subnet":
      return (
        <svg
          viewBox="0 0 160 56"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="14"
            y="17"
            width="60"
            height="22"
            rx="4"
            fill="var(--accent-signal-soft)"
            stroke="var(--accent-signal)"
            strokeWidth="1.4"
          />
          <rect
            x="78"
            y="17"
            width="36"
            height="22"
            rx="4"
            fill="var(--surface-card)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <rect
            x="118"
            y="17"
            width="28"
            height="22"
            rx="4"
            fill="var(--surface-card)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <line
            x1="24"
            y1="28"
            x2="64"
            y2="28"
            stroke="var(--accent-signal)"
            strokeWidth="1.5"
          />
          <line
            x1="86"
            y1="28"
            x2="106"
            y2="28"
            stroke="var(--text-secondary)"
            strokeWidth="1.5"
          />
          <text
            x="44"
            y="50"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="6.5"
            fill="var(--accent-signal)"
          >
            /24
          </text>
          <text
            x="96"
            y="50"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="6.5"
            fill="var(--text-secondary)"
          >
            /26
          </text>
          <text
            x="132"
            y="50"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="6.5"
            fill="var(--text-secondary)"
          >
            /28
          </text>
        </svg>
      );

    case "web":
      return (
        <svg
          viewBox="0 0 160 56"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="20"
            y="10"
            width="86"
            height="36"
            rx="5"
            fill="var(--surface-card)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <line
            x1="20"
            y1="20"
            x2="106"
            y2="20"
            stroke="var(--border-hairline)"
            strokeWidth="1.2"
          />
          <circle cx="29" cy="15" r="2" fill="var(--accent-signal)" />
          <line
            x1="29"
            y1="29"
            x2="76"
            y2="29"
            stroke="var(--text-primary)"
            strokeWidth="1.6"
          />
          <line
            x1="29"
            y1="36"
            x2="58"
            y2="36"
            stroke="var(--text-secondary)"
            strokeWidth="1.4"
          />
          <rect
            x="116"
            y="14"
            width="24"
            height="32"
            rx="4"
            fill="var(--surface-card)"
            stroke="var(--accent-signal)"
            strokeWidth="1.5"
          />
          <line
            x1="122"
            y1="24"
            x2="134"
            y2="24"
            stroke="var(--accent-signal)"
            strokeWidth="1.5"
          />
          <line
            x1="122"
            y1="31"
            x2="132"
            y2="31"
            stroke="var(--text-secondary)"
            strokeWidth="1.3"
          />
          <text
            x="99"
            y="17"
            textAnchor="end"
            fontFamily="var(--font-mono), monospace"
            fontSize="5.5"
            fill="var(--text-secondary)"
          >
            NEXT
          </text>
          <text
            x="128"
            y="41.5"
            textAnchor="middle"
            fontFamily="var(--font-mono), monospace"
            fontSize="5.5"
            fill="var(--accent-signal)"
          >
            CV
          </text>
        </svg>
      );
  }
}
