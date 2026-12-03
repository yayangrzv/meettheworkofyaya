import type { Metadata } from "next";
import AboutDesk from "@/components/desk/AboutDesk";

export const metadata: Metadata = { title: "About · Yayang Rahmadina" };

export default function AboutPage() {
  return <AboutDesk />;
}
