"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES } from "@/lib/categories";

export default function ExpenseForm({ expense }) {
  const isEditing = Boolean(expense);
  const router = useRouter();
  const [title, setTitle] = useState(expense?.title ?? "");
  // this means read the title only if there is an existing expense otherwise we are creating a new expense
  const [amount, setAmount] = useState(expense?.amount ?? "");
  const [category, setCategory] = useState(expense?.category ?? CATEGORIES[0]);
  const [date, setDate] = useState(expense?.date ?? "");
  const [error, setError] = useState("");
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const url = isEditing ? `/api/expenses/${expense.id}` : "/api/expenses";
    const response = await fetch(url, {
      method: isEditing ? "PATCH" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, amount: Number(amount), category, date }),
    });
    if (!response.ok) {
      const data = await response.json();
      setError(data.error);
      return;
    }
    router.push("/");
    router.refresh();
  }
  return (
    <form onSubmit={handleSubmit} className="card form">
      <label>
        Title:
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
      </label>
      <label>
        Amount:
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
        />
      </label>
      <label>
        Category:
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </label>
      <label>
        Date:
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" className="button">
        {isEditing ? "Save Changes" : "Create Expense"}
      </button>
    </form>
  );
}
