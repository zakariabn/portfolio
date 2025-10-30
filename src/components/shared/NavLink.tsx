"use client";

import { cn } from "@/lib/utils"; // optional but recommended
import Link from "next/link";
import { usePathname } from "next/navigation";

interface IProps {
  href: string;
  children: React.ReactNode;
  className?: string; // default/inactive
  activeClassName?: string; // active
}

export default function NavLink({
  href,
  children,
  className,
  activeClassName,
}: IProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  const defaultClasses = isActive
    ? "text-primary font-semibold"
    : "text-foreground hover:text-primary/70";

  const finalClass = cn(
    "transition-colors duration-200",
    activeClassName && isActive ? activeClassName : className || defaultClasses
  );

  return (
    <Link href={href} className={finalClass}>
      {children}
    </Link>
  );
}
