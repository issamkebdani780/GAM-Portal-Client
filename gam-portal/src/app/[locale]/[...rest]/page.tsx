import { notFound } from "next/navigation";

// This page only exists to throw notFound(), so it never renders an instant UI.
export const instant = false;

// Unknown URLs under a locale show the translated not-found page.
export default function CatchAllPage() {
  notFound();
}
