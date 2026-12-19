type BrandLogoProps = {
  variant?: "full" | "mark";
  className?: string;
};

export function BrandLogo({ variant = "full", className }: BrandLogoProps) {
  if (variant === "mark") {
    return <img src="/sparksage-mark.png" alt="SparkSage" className={className ?? "h-8 w-8"} />;
  }

  const imageClassName = className ?? "h-9 w-auto max-w-[180px] object-contain";
  return (
    <>
      <img src="/sparksage-logo.png" alt="SparkSage" className={`dark:hidden ${imageClassName}`} />
      <img
        src="/sparksage-logo-dark.png"
        alt=""
        aria-hidden="true"
        className={`hidden dark:block ${imageClassName}`}
      />
    </>
  );
}