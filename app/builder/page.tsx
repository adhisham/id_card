import { BuilderApp } from "@/components/builder/BuilderApp";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Builder Studio",
  description: "Create your HH Goa 2026 PFP frame or Builder ID card.",
};

export default function BuilderPage() {
  return <BuilderApp />;
}
