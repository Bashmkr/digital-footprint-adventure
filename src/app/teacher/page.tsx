import type { Metadata } from "next";
import { TeacherScreen } from "@/components/screens/TeacherScreen";

export const metadata: Metadata = { title: "Teacher · Digital Footprint Adventure" };

export default function TeacherPage() {
  return <TeacherScreen />;
}
