import { Reveal } from "@/components/animations/Reveal";
import { WordReveal } from "@/components/animations/WordReveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  /** Wrap words in *asterisks* for italic emphasis. */
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  size?: "md" | "lg" | "xl";
  tone?: "dark" | "light";
  className?: string;
  titleClassName?: string;
  id?: string;
  immediate?: boolean;
};

const titleSizes = { md: "text-display-sm", lg: "text-display-md", xl: "text-display-lg" };

/** Eyebrow + serif title (word reveal) + optional lead paragraph. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  size = "lg",
  tone = "dark",
  className,
  titleClassName,
  id,
  immediate,
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal immediate={immediate} distance={12} className={cn("mb-5", align === "center" && "flex justify-center")}>
          <span className={cn("eyebrow", light && "text-sage-200 before:bg-gold-300")}>{eyebrow}</span>
        </Reveal>
      )}
      <WordReveal
        as={as}
        id={id}
        text={title}
        immediate={immediate}
        className={cn(titleSizes[size], light && "text-cream", titleClassName)}
        emphasisClassName={light ? "italic text-gold-300" : "italic text-terra-600"}
      />
      {description && (
        <Reveal immediate={immediate} delay={0.15} className="mt-6">
          <p className={cn("lead", light && "text-sage-100", align === "center" && "mx-auto max-w-2xl")}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
