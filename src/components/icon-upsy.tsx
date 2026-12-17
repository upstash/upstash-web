import type { SVGProps } from "react";

// The Upsy app icon from upstash/upsy-core (web/public/brand/upsy-icon.svg):
// a dark tile with the white Upsy mark, like the other product icons.
export default function IconUpsy({
  width = 36,
  ...props
}: SVGProps<SVGSVGElement>) {
  const height = props.height || width;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <rect width="64" height="64" rx="16" fill="#1A2333" />
      <g transform="translate(32 32) scale(0.7) translate(-32 -31)">
        <path
          d="M14 12V32a18 18 0 0 0 36 0V12"
          stroke="white"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="32" cy="32" r="8" fill="white" />
      </g>
    </svg>
  );
}
