"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useExpenses } from "@/lib/demo-store";
import ExpenseList from "@/components/ExpenseList";

function DemoExpenses() {
  const searchParams = useSearchParams();
  const expenses = useExpenses();
  if (!expenses) return <p className="loading">Loading...</p>;
  const filters = {
    month: searchParams.get("month") ?? undefined,
    category: searchParams.get("category") ?? undefined,
  };
  return <ExpenseList expenses={expenses} filters={filters} />;
}

export default function DemoHomePage() {
  return (
    <Suspense fallback={<p className="loading">Loading...</p>}>
      <DemoExpenses />
    </Suspense>
  );
}
