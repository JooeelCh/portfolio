import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

// La entrada es solo CSS (.reveal en globals.css): el contenido llega visible
// desde el servidor y no depende de JavaScript.
export function Reveal({ children, className }: RevealProps) {
  return <div className={cn("reveal", className)}>{children}</div>;
}
