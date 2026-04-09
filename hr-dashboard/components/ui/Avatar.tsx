const colorMap: Record<string, string> = {
  A: "bg-primary",
  B: "bg-emerald-500",
  C: "bg-amber-500",
  D: "bg-pink-500",
  E: "bg-violet-500",
  F: "bg-cyan-500",
  G: "bg-rose-500",
  H: "bg-teal-500",
  I: "bg-indigo-500",
  J: "bg-orange-500",
};

function getColor(initial: string): string {
  return colorMap[initial.charAt(0).toUpperCase()] || "bg-primary";
}

interface AvatarProps {
  initials: string;
  size?: "sm" | "md";
}

export default function Avatar({ initials, size = "md" }: AvatarProps) {
  const sizeClass = size === "sm" ? "h-8 w-8 text-xs" : "h-10 w-10 text-sm";
  return (
    <div
      className={`flex items-center justify-center rounded-full font-semibold text-white shrink-0 ${sizeClass} ${getColor(initials)}`}
    >
      {initials}
    </div>
  );
}
