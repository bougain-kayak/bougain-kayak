"use client";

import { useBootComplete } from "@/lib/boot";
import HeroCinematic from "./HeroCinematic";

/**
 * Keyed on the boot loader: the opening choreography runs on a timeline that
 * starts at mount, so without this the whole sequence would play out behind
 * the loader and the hero would be revealed already finished, or caught
 * mid-stage. Remounting when the loader clears restarts every timed entrance
 * from the top, which is the only handover the subcomponents need: none of
 * them has to know the loader exists.
 */
export default function Hero() {
  const booted = useBootComplete();
  return <HeroCinematic key={booted ? "live" : "boot"} />;
}
