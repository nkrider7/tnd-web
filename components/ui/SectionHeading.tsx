import Reveal from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  italicWord?: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  italicWord,
  description,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const textColor = dark ? "text-canvas" : "text-charcoal";
  const mutedColor = dark ? "text-canvas/70" : "text-stone";

  const renderTitle = () => {
    if (!italicWord || !title.includes(italicWord)) {
      return (
        <h2
          className={`font-editorial text-display-section font-normal ${textColor}`}
        >
          {title}
        </h2>
      );
    }

    const parts = title.split(italicWord);
    return (
      <h2
        className={`font-editorial text-display-section font-normal ${textColor}`}
      >
        {parts[0]}
        <em className="italic">{italicWord}</em>
        {parts[1]}
      </h2>
    );
  };

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow && (
        <Reveal delay={0}>
          <p
            className={`font-grotesk mb-6 text-xs font-semibold uppercase tracking-[0.12em] ${mutedColor}`}
          >
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.1}>{renderTitle()}</Reveal>
      {description && (
        <Reveal delay={0.2}>
          <p className={`font-grotesk text-body-large mt-8 ${mutedColor}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
