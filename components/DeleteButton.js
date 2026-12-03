"use client";
import { useRouter } from "next/navigation";
import { removeExpense } from "@/lib/api";

export default function DeleteButton({ id }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Are you sure?")) return;

    const deleted = await removeExpense(id);

    if (deleted) {
      router.refresh();
    }
  }

  return (
    <button onClick={handleDelete} className="link-button danger">
      Delete
    </button>
  );
}
