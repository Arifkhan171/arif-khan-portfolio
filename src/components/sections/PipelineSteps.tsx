import { m, type Variants } from "motion/react";
import { duration, easeOut, useMotionPresets } from "@/lib/animations";

const stepsStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.03 } },
};

/**
 * Circles and lines light up one after another (opacity of a lit layer over the neutral one, so the
 * colors stay theme tokens). `custom` = step number; a line gets `i + 0.5`. The child's own delay counts
 * from the parent's state change, so it carries the whole 80 ms per step.
 */
const lightUp: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: { delay: 0.15 + i * 0.08, duration: duration.fast, ease: easeOut },
  }),
};

/** Numbered, connected steps. Takes its animation state from the parent's variants. */
export function PipelineSteps({
  steps,
  className,
}: {
  steps: readonly string[];
  className?: string;
}) {
  const { staggerItem, reduced } = useMotionPresets();
  // With reduced motion the lit layers have no variants: they are lit at once.
  const lit = reduced ? undefined : lightUp;
  return (
    <m.ol variants={stepsStagger} className={className}>
      {steps.map((step, i) => (
        <m.li
          key={`${i}-${step}`}
          variants={staggerItem}
          className="relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 pb-3 before:absolute before:top-8 before:bottom-1 before:left-[calc(0.875rem-0.5px)] before:w-px before:bg-border last:pb-0 last:before:hidden"
        >
          <span
            aria-hidden="true"
            className="relative flex size-7 items-center justify-center rounded-full bg-surface-muted font-mono text-caption tabular-nums text-muted"
          >
            {i + 1}
            <m.span
              variants={lit}
              custom={i}
              className="absolute inset-0 flex items-center justify-center rounded-full bg-detail-soft text-detail"
            >
              {i + 1}
            </m.span>
          </span>
          {i < steps.length - 1 && (
            <m.span
              aria-hidden="true"
              variants={lit}
              custom={i + 0.5}
              className="absolute top-8 bottom-1 left-[calc(0.875rem-0.5px)] w-px bg-detail"
            />
          )}
          <span className="pt-1 text-small">{step}</span>
        </m.li>
      ))}
    </m.ol>
  );
}
