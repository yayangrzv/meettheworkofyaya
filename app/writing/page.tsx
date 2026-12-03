import type { Metadata } from "next";
import WritingDesk from "@/components/desk/WritingDesk";

export const metadata: Metadata = { title: "Writing · Yayang Rahmadina" };

export default function WritingPage() {
  return <WritingDesk />;
}
