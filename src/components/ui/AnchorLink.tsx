"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { handleAnchorClick, resolveSectionHref } from "@/lib/scroll";
import { startRouteTransition } from "@/lib/routeTransition";

interface AnchorLinkProps extends Omit<ComponentProps<typeof Link>, "href"> {
  href: string;
}

/** `/experiences/stays` and `/experiences/stays/` are the same page. */
function normalisePath(value: string) {
  const path = value.split("#")[0].split("?")[0];
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

/**
 * `next/link` that smooth-scrolls (via Lenis when active) for `#hash` hrefs.
 *
 * Links to a landing-page section are rewritten to `/#section` when rendered
 * on another route, so the shared Header, Footer and cards work from any page
 * without each of them knowing where it is.
 *
 * A click that ends up leaving the current page also raises the route
 * transition, which is what brings the page loader down over the gap.
 */
export default function AnchorLink({ href, onClick, ...rest }: AnchorLinkProps) {
  const pathname = usePathname();
  const resolved = resolveSectionHref(href, pathname);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;

    handleAnchorClick(event, resolved);
    if (event.defaultPrevented) return;

    // Modified clicks open a new tab, so the current page is not going away.
    const plainClick =
      !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0;
    const leavingPage =
      resolved.startsWith("/") && normalisePath(resolved) !== normalisePath(pathname);

    if (plainClick && leavingPage) startRouteTransition(pathname);
  };

  return <Link href={resolved} onClick={handleClick} {...rest} />;
}
