"use client";

import type { ReactNode } from "react";
import { useDoodleInView } from "@/hooks/useDoodleInView";

type DoodleSectionProps = {
  className?: string;
  id?: string;
  children: ReactNode;
};

export default function DoodleSection({ className, id, children }: DoodleSectionProps) {
  const ref = useDoodleInView<HTMLElement>();

  return (
    <section ref={ref} id={id} className={className} data-doodles>
      {children}
    </section>
  );
}
