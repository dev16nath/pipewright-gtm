import { LOGO_H, LOGO_LETTERS, LOGO_MARK, LOGO_W } from "./logoPaths";

/** Pipewright logo exported from Figma (node 168:1712): quarter-wheel mark + wordmark. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={LOGO_W}
      height={LOGO_H}
      viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Pipewright"
    >
      <g fill="#fff">
        {LOGO_LETTERS.map((d) => (
          <path key={d.slice(0, 16)} d={d} />
        ))}
      </g>
      <path fill="#4FF0B0" fillRule="evenodd" clipRule="evenodd" d={LOGO_MARK} />
    </svg>
  );
}
