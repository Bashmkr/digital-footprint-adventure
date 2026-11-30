import type { Metadata } from "next";
import { Suspense } from "react";
import { TeacherLoginScreen } from "@/components/screens/TeacherLoginScreen";

export const metadata: Metadata = { title: "Teacher sign in · Digital Footprint Adventure", robots: { index: false } };

export default function TeacherLoginPage() {
  return (
    <Suspense>
      <TeacherLoginScreen />
    </Suspense>
  );
}
