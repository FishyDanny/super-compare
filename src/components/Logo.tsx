interface LogoProps {
  className?: string;
}

export const Logo = ({ className = "" }: LogoProps) => {
  return (
    <svg
      viewBox="0 0 160 32"
      className={className}
      aria-label="RetireMate"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="text-secondary" fill="currentColor">
        <rect x="1" y="20" width="4" height="8" rx="1" />
        <rect x="9" y="14" width="4" height="14" rx="1" />
        <rect x="17" y="6" width="4" height="22" rx="1" />
      </g>
      <polyline
        points="3,20 11,14 19,6"
        className="text-secondary"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="34"
        y="23"
        className="text-primary"
        fill="currentColor"
        fontFamily="ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
        fontWeight="700"
        fontSize="19"
      >
        RetireMate
      </text>
    </svg>
  );
};
