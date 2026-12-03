import { CATEGORIES } from "./categories";
export function validateExpense({ title, amount, category, date }) {
  if (!title || title.trim() === "") return "please provide a title";

  if (typeof amount !== "number" || !(amount > 0))
    return "please provide an amount";

  if (!CATEGORIES.includes(category)) return "please pick a category";

  if (!date) return "please pick a date";

  return null;
}
