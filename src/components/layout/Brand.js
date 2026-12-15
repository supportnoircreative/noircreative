import Link from "next/link";
import { LogoWordmark } from "@/components/layout/LogoWordmark";

export function Brand({ compact = false }) {
  return (
    <Link href="/" aria-label="Grid Space, home" className="flex items-center">
      <LogoWordmark
        className={`transition-[height] duration-300 ${compact ? "h-8" : "h-9 md:h-11"}`}
        textClassName={compact ? "text-[19px]" : "text-[20px] md:text-[24px]"}
      />
    </Link>
  );
}
