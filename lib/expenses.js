import "server-only";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const expensesFile = path.join(process.cwd(), "data", "expenses.json");

export async function getExpenses() {
  // await new Promise((resolve) => setTimeout(resolve, 2000)); // simulate async operation
  const text = await readFile(expensesFile, "utf-8");
  const expenses = JSON.parse(text);
  return expenses.sort((a, b) => b.date.localeCompare(a.date));
}

export async function saveExpenses(expenses) {
  await writeFile(expensesFile, JSON.stringify(expenses, null, 2), "utf-8");
}

export async function getExpense(id) {
  const expenses = await getExpenses();
  return expenses.find((expense) => expense.id === id);
}

export async function updateExpense(id, { title, amount, category, date }) {
  const expenses = await getExpenses();
  const index = expenses.findIndex((expense) => expense.id === id);
  if (index === -1) return null;
  const updatedExpense = {
    id,
    title: title.trim(),
    amount,
    category,
    date,
  };
  expenses[index] = updatedExpense;
  await saveExpenses(expenses);
  return updatedExpense;
}

export async function createExpense({ title, amount, category, date }) {
  const expenses = await getExpenses();
  const expense = {
    id: crypto.randomUUID(),
    title: title.trim(),
    amount,
    category,
    date,
  };
  await saveExpenses([...expenses, expense]); // old list + new expense
  return expense;
}

export async function deleteExpense(id) {
  const expenses = await getExpenses();
  const remaining = expenses.filter((expense) => expense.id !== id); // keep all expenses except the one to delete
  if (remaining.length === expenses.length) return false; // if no expense was removed, return false
  await saveExpenses(remaining); // save the updated list of expenses
  return true; // return true if the expense was successfully deleted
}
