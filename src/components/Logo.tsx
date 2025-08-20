import * as React from "react"

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1em"
      height="1em"
      aria-label="AthinC Logo"
      {...props}
    >
      <g fill="currentColor">
        <path d="M164.38 35.62A104 104 0 0 0 36 128a103.1 103.1 0 0 0 2.21 21.84L91.63 60.41a40 40 0 1 1 54.54 54.54L56.74 204.38A104 104 0 1 0 164.38 35.62Z" opacity=".2" />
        <path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88Z" />
        <path d="M96 136a40 40 0 1 0-40-40a40 40 0 0 0 40 40Zm0-64a24 24 0 1 1-24 24a24 24 0 0 1 24-24Z" />
      </g>
    </svg>
  );
}
