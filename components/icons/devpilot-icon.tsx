import * as React from "react";

export function DevPilotIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label="DevPilot" {...props}>
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path
        d="M20 22l-9 10 9 10M44 22l9 10-9 10M36 18l-8 28"
        className="stroke-primary-foreground"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
