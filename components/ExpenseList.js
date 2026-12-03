import { formatMoney, sum, getMonths } from "@/lib/helpers";
import { isDemo } from "@/lib/demo";
import Filters from "@/components/filters";
import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";

// Shared by the server-rendered home page and the GitHub Pages demo
export default function ExpenseList({ expenses, filters }) {
  if (expenses.length === 0) {
    return (
      <main>
        <h1> Expenses </h1>
        <p className="muted">No expenses found.</p>
        <Link href="/expenses/new" className="button">
          Add Expense
        </Link>
      </main>
    );
  }
  const months = getMonths(expenses);
  const month = filters.month ?? months[0];
  const category = filters.category ?? "all";
  const monthExpenses = expenses.filter((expense) =>
    expense.date.startsWith(month),
  );
  const shownExpenses =
    category === "all"
      ? monthExpenses
      : monthExpenses.filter((expense) => expense.category === category);

  return (
    <main>
      <div className="page-header">
        <h1>Expenses</h1>
        <Link href="/expenses/new" className="button">
          Add Expense
        </Link>
      </div>
      <Filters months={months} month={month} category={category} />
      <section className="card">
        <div className="list-header">
          <h2>{category === "all" ? "All Expenses" : category}</h2>
          <p className="total">{formatMoney(sum(shownExpenses))}</p>
        </div>
        {shownExpenses.length === 0 && (
          <p className="muted">No expenses found.</p>
        )}
        <ul className="expense-list">
          {shownExpenses.map((expense) => (
            <li key={expense.id} className="expense">
              <div>
                <p className="expense-title">{expense.title}</p>
                <p className="muted">
                  {expense.category} : {expense.date}
                </p>
              </div>
              <p className="expense-amount">{formatMoney(expense.amount)}</p>
              <div className="expense-actions">
                {/* the static demo can't pre-build a page per expense id */}
                <Link
                  href={
                    isDemo
                      ? `/expenses/edit?id=${expense.id}`
                      : `/expenses/${expense.id}/edit`
                  }
                >
                  Edit
                </Link>
                <DeleteButton id={expense.id} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
