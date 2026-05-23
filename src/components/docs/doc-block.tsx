import { Info, CheckCircle2, AlertTriangle } from "lucide-react";
import type { DocBlock } from "@/types/docs";
import { cn } from "@/lib/utils";

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const tones = {
  info: { icon: Info, ring: "border-[var(--color-bone-400)]/50" },
  success: { icon: CheckCircle2, ring: "border-emerald-500/30" },
  warn: { icon: AlertTriangle, ring: "border-amber-500/40" },
} as const;

export function DocBlocks({ blocks }: { blocks: DocBlock[] }) {
  return (
    <div className="flex flex-col gap-6">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: DocBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h2
          id={slugify(block.text)}
          className="scroll-mt-28 text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--color-ink)] mt-4 first:mt-0"
        >
          {block.text}
        </h2>
      );

    case "paragraph":
      return (
        <p className="text-[16px] leading-[1.8] text-[var(--color-ink-soft)]">
          {block.text}
        </p>
      );

    case "list":
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag
          className={cn(
            "flex flex-col gap-2.5 pl-1",
            block.ordered ? "list-none" : "list-none",
          )}
        >
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-[16px] leading-[1.7] text-[var(--color-ink-soft)]">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-bone-500)]" />
              <span>{item}</span>
            </li>
          ))}
        </ListTag>
      );

    case "callout": {
      const tone = tones[block.tone ?? "info"];
      const Icon = tone.icon;
      return (
        <div className={cn("glass rounded-2xl border p-5 flex gap-4", tone.ring)}>
          <Icon className="h-5 w-5 shrink-0 mt-0.5 text-[var(--color-ink)]" strokeWidth={1.75} />
          <div>
            {block.title && (
              <p className="text-sm font-semibold text-[var(--color-ink)]">{block.title}</p>
            )}
            <p className="mt-1 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
              {block.text}
            </p>
          </div>
        </div>
      );
    }

    case "cards":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {block.items.map((item, i) => (
            <div key={i} className="glass rounded-2xl p-5">
              <p className="text-base font-semibold tracking-tight text-[var(--color-ink)]">
                {item.title}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      );

    case "steps":
      return (
        <ol className="flex flex-col gap-4">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--color-ink)] text-[13px] font-semibold text-[var(--color-bone-100)]">
                {i + 1}
              </span>
              <div className="pt-0.5">
                <p className="text-base font-semibold tracking-tight text-[var(--color-ink)]">
                  {item.title}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
                  {item.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "faq":
      return (
        <div className="flex flex-col gap-3">
          {block.items.map((item, i) => (
            <div key={i} className="glass rounded-2xl p-5">
              <p className="text-base font-semibold tracking-tight text-[var(--color-ink)]">
                {item.q}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      );

    case "divider":
      return <hr className="border-[var(--color-bone-300)]/70" />;

    default:
      return null;
  }
}
