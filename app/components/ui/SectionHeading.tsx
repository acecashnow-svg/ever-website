type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  alignment?: "left" | "center";
  theme?: "light" | "dark";
  maxWidth?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  alignment = "left",
  theme = "light",
  maxWidth = "max-w-4xl",
}: SectionHeadingProps) {
  const centered = alignment === "center";
  const dark = theme === "dark";

  return (
    <div
      className={`${maxWidth} ${
        centered ? "mx-auto text-center" : "text-left"
      }`}
    >
      <div
        className={`flex items-center gap-4 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-12 bg-[#d4a43c]" />

        <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#c39028]">
          {eyebrow}
        </p>

        {centered && <span className="h-px w-12 bg-[#d4a43c]" />}
      </div>

      <h2
        className={`mt-7 text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-6xl ${
          dark ? "text-white" : "text-[#071426]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-7 text-lg leading-8 ${
            dark ? "text-white/65" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}