import type { Metadata } from "next";
import Contact from "@/components/Contact";
import SubpageShell from "@/components/desk/SubpageShell";

export const metadata: Metadata = { title: "Contact · Yayang Rahmadina" };

export default function ContactPage() {
  return (
    <SubpageShell>
      <Contact />
    </SubpageShell>
  );
}
