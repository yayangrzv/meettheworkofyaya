import type { Metadata } from "next";
import Explorations from "@/components/Explorations";
import SubpageShell from "@/components/desk/SubpageShell";

export const metadata: Metadata = { title: "Explorations · Yayang Rahmadina" };

export default function ExplorationsPage() {
  return (
    <SubpageShell>
      <Explorations />
    </SubpageShell>
  );
}
