"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { handleAnchorClick } from "@/lib/scroll";

interface AnchorLinkProps extends Omit<ComponentProps<typeof Link>, "href"> {
  href: string;
}

/** `next/link` that smooth-scrolls (via Lenis when active) for `#hash` hrefs. */
export default function AnchorLink({ href, onClick, ...rest }: AnchorLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented) handleAnchorClick(event, href);
  };

  return <Link href={href} onClick={handleClick} {...rest} />;
}

