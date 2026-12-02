import type { Metadata } from "next";
import Works from "@/components/Works";
import SubpageShell from "@/components/desk/SubpageShell";

export const metadata: Metadata = { title: "Selected Works · Yayang Rahmadina" };

export default function WorksPage() {
  return (
    <SubpageShell>
      <Works />
    </SubpageShell>
  );
}
