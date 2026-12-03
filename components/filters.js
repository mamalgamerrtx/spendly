"use client";
// import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatMonth } from "@/lib/helpers";
import { CATEGORIES } from "@/lib/categories";

export default function Filters({ months, month, category }) {
  const router = useRouter();
  function handleMonthChange(e) {
    router.push(`/?month=${e.target.value}&category=${category}`);
  }
  function handleCategoryChange(e) {
    router.push(`/?month=${month}&category=${e.target.value}`);
  }

  return (
    <div className="filters">
      <select value={month} onChange={handleMonthChange}>
        {months.map((m) => (
          <option key={m} value={m}>
            {formatMonth(m)}
          </option>
        ))}
      </select>
      <select value={category} onChange={handleCategoryChange}>
        <option value="all">All Categories</option>
        {CATEGORIES.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
    </div>
  );
}
