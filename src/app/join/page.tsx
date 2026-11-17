import type { Metadata } from "next";
import { Suspense } from "react";
import { JoinScreen } from "@/components/screens/JoinScreen";

export const metadata: Metadata = { title: "Join · Digital Footprint Adventure" };

export default function JoinPage() {
  // JoinScreen reads ?room= from the URL, which needs a Suspense boundary.
  return (
    <Suspense>
      <JoinScreen />
    </Suspense>
  );
}
