import type { ReactNode } from "react";
import Link from "@/components/v1/Link";

export default function CopyLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      underline
      className="w-fit text-v1-body-lg text-v1-frost"
    >
      {children}
    </Link>
  );
}
