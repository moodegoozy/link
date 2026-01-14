interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  className?: string;
}

export default function Logo({ size = "md", showText = false, className = "" }: LogoProps) {
  const sizes = {
    sm: "w-10 h-10",
    md: "w-16 h-16",
    lg: "w-20 h-20",
    xl: "w-28 h-28",
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src="/logo.png"
        alt="لينك"
        className={`${sizes[size]} object-contain rounded-xl`}
      />
      {showText && (
        <div className="text-right">
          <h1 className="text-[#2C2C2C] font-bold text-lg">لينك</h1>
          <p className="text-[#7A7A7A] text-xs">Link</p>
        </div>
      )}
    </div>
  );
}
