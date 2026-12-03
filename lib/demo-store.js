// Browser-only storage for the GitHub Pages demo, which has no server.
// Expenses live in localStorage, starting from the sample data.
import { useSyncExternalStore } from "react";
import seed from "@/data/expenses.json";

const STORAGE_KEY = "spendly-expenses";
const listeners = new Set();
let cache = null;

function sortByDate(expenses) {
  return [...expenses].sort((a, b) => b.date.localeCompare(a.date));
}

export function getExpenses() {
  if (cache) return cache;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    cache = sortByDate(Array.isArray(saved) ? saved : seed);
  } catch {
    cache = sortByDate(seed);
  }
  return cache;
}

// The static HTML is built without localStorage, so pages show a loading state first
export function getServerExpenses() {
  return null;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Re-renders the component whenever expenses change; null until loaded
export function useExpenses() {
  return useSyncExternalStore(subscribe, getExpenses, getServerExpenses);
}

function saveExpenses(expenses) {
  cache = sortByDate(expenses);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // storage can be blocked (e.g. private browsing); changes last until reload
  }
  listeners.forEach((listener) => listener());
}

export function createExpense({ title, amount, category, date }) {
  const expense = {
    id: crypto.randomUUID(),
    title: title.trim(),
    amount,
    category,
    date,
  };
  saveExpenses([...getExpenses(), expense]);
  return expense;
}

export function updateExpense(id, { title, amount, category, date }) {
  const expenses = getExpenses();
  if (!expenses.some((expense) => expense.id === id)) return null;
  const updatedExpense = { id, title: title.trim(), amount, category, date };
  saveExpenses(
    expenses.map((expense) => (expense.id === id ? updatedExpense : expense)),
  );
  return updatedExpense;
}

export function deleteExpense(id) {
  const expenses = getExpenses();
  const remaining = expenses.filter((expense) => expense.id !== id);
  if (remaining.length === expenses.length) return false;
  saveExpenses(remaining);
  return true;
}
