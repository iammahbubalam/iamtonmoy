"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { travel } from "@/lib/story";

type Props = Omit<ComponentProps<typeof Link>, "href" | "transitionTypes"> & {
  href: string;
  /** Overrides the direction worked out from the story order, for links that know better (the pager). */
  direction?: "nav-forward" | "nav-back";
};

/**
 * The site's internal link. It tags each navigation with its direction through the story, so the
 * page transition slides content forward or back (see components/page-transition.tsx).
 */
export function StoryLink({ href, direction, ...rest }: Props) {
  const from = usePathname();
  return <Link href={href} transitionTypes={direction ? [direction] : travel(from, href)} {...rest} />;
}
