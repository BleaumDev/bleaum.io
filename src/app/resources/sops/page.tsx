import type { Metadata } from "next";
import SopsView from "@/components/views/sops";
import { SopsHeroArt } from "./_hero/sops-hero-art";

export const metadata: Metadata = {
  title: "SOPs",
  description:
    "Standard operating procedures for compliance, inventory, delivery, payments, staffing and more.",
  keywords: ["standard operating procedures", "SOPs", "compliance SOPs", "inventory SOPs", "delivery SOPs", "staffing"],
};

export default function SopsPage() {
  return <SopsView art={<SopsHeroArt />} />;
}
