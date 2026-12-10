import { ViewTransition, type ReactNode } from "react";

/* The animation classes are defined in globals.css (::view-transition-old/new(.nav-forward) and the rest). */
const travel = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "page-arrive" };

/**
 * Wraps a page's <main>. On navigation the old page leaves and the new one arrives, sliding in the
 * direction of travel through the story. With no direction (content that streamed in after the
 * navigation, as a system chapter can when its prefetch has not landed), it rises into place.
 * It lives in each page, not the layout: a layout persists across navigations, so it never enters or exits.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={travel} exit={travel} default="none">
      {children}
    </ViewTransition>
  );
}

/**
 * Gives an element an identity across pages. When the same name is on screen before and after a
 * navigation, the element morphs from its old place and size to its new ones.
 * The child should hug its content (inline-block) so its text scales evenly.
 */
export function Morph({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
