import type { Metadata } from "next";
import About from "@/components/About";
import Stats from "@/components/Stats";
import SubpageShell from "@/components/desk/SubpageShell";

export const metadata: Metadata = { title: "About · Yayang Rahmadina" };

export default function AboutPage() {
  return (
    <SubpageShell>
      <About />
      <Stats />
    </SubpageShell>
  );
}
