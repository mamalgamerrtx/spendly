"use client";
// The demo uses /expenses/edit?id=... because a static site can't
// pre-build /expenses/[id]/edit for expenses added in the browser
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useExpenses } from "@/lib/demo-store";
import ExpenseForm from "@/components/ExpenseForm";

function DemoEditExpense() {
  const id = useSearchParams().get("id");
  const expenses = useExpenses();
  if (!expenses) return <p className="loading">Loading...</p>;
  const expense = expenses.find((expense) => expense.id === id);
  if (!expense) {
    return (
      <main>
        <h1>Expense not found</h1>
        <Link href="/" className="button">
          Back to expenses
        </Link>
      </main>
    );
  }
  return (
    <main>
      <h1>Edit Expense</h1>
      <ExpenseForm expense={expense} />
    </main>
  );
}

export default function DemoEditExpensePage() {
  return (
    <Suspense fallback={<p className="loading">Loading...</p>}>
      <DemoEditExpense />
    </Suspense>
  );
}
