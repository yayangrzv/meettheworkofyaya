import type { Metadata } from "next";
import PayloadCase from "@/components/desk/PayloadCase";

export const metadata: Metadata = {
  title: "Payload Monitoring System · Yayang Rahmadina",
  description: "A working prototype of an in-cab payload monitoring app for Lacak.io, designed by Yayang Rahmadina.",
};

export default function PayloadMonitoringPage() {
  return <PayloadCase />;
}
