import type { Metadata } from "next";
import WorksDesk from "@/components/desk/WorksDesk";

export const metadata: Metadata = { title: "Selected Works · Yayang Rahmadina" };

export default function WorksPage() {
  return <WorksDesk />;
}
