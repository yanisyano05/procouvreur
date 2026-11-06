interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div
      className={
        isCenter
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl text-left"
      }
    >
      {eyebrow && (
        <span className="text-accent-warm-foreground bg-accent-warm/15 inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="text-primary mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground mt-4 text-base leading-relaxed md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
