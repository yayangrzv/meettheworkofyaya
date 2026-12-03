import type { Metadata } from "next";
import Writing from "@/components/Writing";
import SubpageShell from "@/components/desk/SubpageShell";

export const metadata: Metadata = { title: "Writing · Yayang Rahmadina" };

export default function WritingPage() {
  return (
    <SubpageShell>
      <Writing />
    </SubpageShell>
  );
}
