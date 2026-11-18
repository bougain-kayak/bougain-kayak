"use client";

import { useBootComplete } from "@/lib/boot";
import HeroCinematic from "./HeroCinematic";

/**
 * The cinematic "Into the Golden Hour" scene, at every width. The plates and
 * the SVG overlays all render into the photograph’s own 2560x1440 space with
 * cover/slice, so they stay registered with one another whatever the
 * viewport aspect is — narrow screens simply crop in tighter on the bow.
 *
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
