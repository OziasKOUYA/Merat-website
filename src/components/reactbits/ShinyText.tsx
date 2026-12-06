/* Adapté de React Bits — ShinyText */
import { cn } from "@/lib/format";

export function ShinyText({ text, className, dark = false }: { text: string; className?: string; dark?: boolean }) {
  return (
    <span
      className={cn("inline-block animate-shine bg-clip-text text-transparent", className)}
      style={{
        backgroundImage: dark
          ? "linear-gradient(120deg, #a8a49d 40%, #ffffff 50%, #a8a49d 60%)"
          : "linear-gradient(120deg, #6d6a65 40%, #ee5014 50%, #6d6a65 60%)",
        backgroundSize: "200% 100%",
      }}
    >
      {text}
    </span>
  );
}
