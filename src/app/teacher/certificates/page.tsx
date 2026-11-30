import type { Metadata } from "next";
import { Suspense } from "react";
import { CertificatesScreen } from "@/components/screens/CertificatesScreen";

export const metadata: Metadata = { title: "Certificates · Digital Footprint Adventure" };

export default function CertificatesPage() {
  return (
    <Suspense fallback={null}>
      <CertificatesScreen />
    </Suspense>
  );
}
