import Link from "next/link";

import { DevPilotIcon } from "@/components/icons/devpilot-icon";

export function BrandMark() {
  return (
    <Link href="/" className="flex items-center gap-2 font-heading font-semibold">
      <DevPilotIcon className="size-7 rounded-lg" />
      DevPilot
    </Link>
  );
}
