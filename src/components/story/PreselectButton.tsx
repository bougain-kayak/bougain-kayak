"use client";

import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import { setPreselectedExperience } from "@/lib/experiencePreselect";

interface PreselectButtonProps {
  children: ReactNode;
  href: string;
  /** An `Experience.title`, chosen in the enquiry form before it scrolls in. */
  experience: string;
  variant?: "primary" | "outline" | "light" | "outlineLight";
}

/** A call to action that arrives at the enquiry form with the offering already chosen. */
export default function PreselectButton({
  children,
  href,
  experience,
  variant = "primary",
}: PreselectButtonProps) {
  return (
    <span onClick={() => setPreselectedExperience(experience)}>
      <Button href={href} variant={variant}>
        {children}
      </Button>
    </span>
  );
}
