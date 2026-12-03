import { getExpenses } from "@/lib/expenses";
import ExpenseList from "@/components/ExpenseList";

export const dynamic = "force-dynamic";

export default async function HomePage({ searchParams }) {
  const filters = await searchParams;
  const expenses = await getExpenses();
  return <ExpenseList expenses={expenses} filters={filters} />;
}
