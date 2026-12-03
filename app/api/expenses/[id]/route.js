import { deleteExpense, updateExpense } from "@/lib/expenses";
import { validateExpense } from "@/lib/validate";

export async function PATCH(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  const error = validateExpense(body);
  if (error) {
    return Response.json({ error }, { status: 400 });
  }
  const expense = await updateExpense(id, body);
  if (!expense) {
    return Response.json({ error: "Expense not found" }, { status: 404 });
  }
  return Response.json(expense);
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const success = await deleteExpense(id);
  if (!success) {
    return new Response("Expense not found", { status: 404 });
  }
  return Response.json({ success: true });
}
