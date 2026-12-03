// Client-side calls for saving and deleting expenses.
// The normal app talks to the API routes; the GitHub Pages demo
// (NEXT_PUBLIC_DEMO=true) has no server, so it uses localStorage instead.
import { validateExpense } from "@/lib/validate";
import { isDemo } from "@/lib/demo";

// Returns an error message, or null if the expense was saved
export async function saveExpense(id, data) {
  if (isDemo) {
    const error = validateExpense(data);
    if (error) return error;
    const store = await import("@/lib/demo-store");
    const saved = id ? store.updateExpense(id, data) : store.createExpense(data);
    return saved ? null : "Expense not found";
  }

  const response = await fetch(id ? `/api/expenses/${id}` : "/api/expenses", {
    method: id ? "PATCH" : "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const result = await response.json();
    return result.error;
  }
  return null;
}

// Returns true if the expense was deleted
export async function removeExpense(id) {
  if (isDemo) {
    const store = await import("@/lib/demo-store");
    return store.deleteExpense(id);
  }

  const response = await fetch(`/api/expenses/${id}`, { method: "DELETE" });
  return response.ok;
}
