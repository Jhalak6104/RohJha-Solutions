import Image from "next/image";
import logo from "../../public/logo.png";

/** RoJha Solutions logo, cut from the brand flyer (transparent PNG). */
export function Logo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={logo}
      alt="RoJha Solutions"
      priority={priority}
      className={`h-10 w-auto sm:h-11 ${className}`}
    />
  );
}
