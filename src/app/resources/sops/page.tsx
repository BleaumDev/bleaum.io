import type { Metadata } from "next";
import SopsView from "@/components/views/sops";
import { SopsHeroArt } from "@/components/views/sops-hero-art";

export const metadata: Metadata = {
  title: "SOPs",
  description:
    "Standard operating procedures for compliance, inventory, delivery, payments, staffing and more.",
};

export default function SopsPage() {
  return <SopsView art={<SopsHeroArt />} />;
}
