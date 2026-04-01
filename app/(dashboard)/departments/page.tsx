
// src/app/department/page.tsx
import DepartmentRegistry from "@/components/department/departmentRegistry";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Department Registry | Admin Dashboard",
  description: "Manage hospital units and staff allocation.",
};

export default function Page() {
  return (
    <main>
      <DepartmentRegistry />
    </main>
  );
}