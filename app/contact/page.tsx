import type { Metadata } from "next";
import ContactDesk from "@/components/desk/ContactDesk";

export const metadata: Metadata = { title: "Contact · Yayang Rahmadina" };

export default function ContactPage() {
  return <ContactDesk />;
}
