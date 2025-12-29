import { useState } from "react";
import { useLibrary } from "../state/LibraryContext.jsx";
import { Input } from "../components/Input.jsx";
import Button from "../components/Button.jsx";

export default function ChildrenPage() {
  const { children, borrowings, dispatch } = useLibrary();
  const [form, setForm] = useState({
    name: "",
    age: 8,
    grade: "",
  });
  const [editingId, setEditingId] = useState(null);

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
  };

  function reset() {
    setForm({ name: "", age: 8, grade: "" });
    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.grade) return;
    const payload = {
      name: form.name,
      age: Number(form.age),
      grade: form.grade,
    };
    if (editingId) {
      dispatch({ type: "UPDATE_CHILD", payload: { ...payload, id: editingId } });
    } else {
      dispatch({ type: "ADD_CHILD", payload });
    }
    reset();
  }

  function handleEdit(child) {
    setEditingId(child.id);
    setForm({ name: child.name, age: child.age, grade: child.grade });
  }

  function handleDelete(id) {
    if (borrowings.some((b) => b.childId === id && !b.returnDate)) {
      alert("Cannot delete child with active borrowings.");
      return;
    }
    if (confirm("Remove this child profile?")) {
      dispatch({ type: "DELETE_CHILD", payload: id });
    }
  }

  function countBorrowings(childId) {
    return borrowings.filter((b) => b.childId === childId && !b.returnDate)
      .length;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-xl font-semibold">Child profiles</h1>
        {editingId && (
          <Button variant="secondary" onClick={reset}>
            Cancel edit
          </Button>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-3 rounded-lg border bg-white p-4 md:grid-cols-3"
      >
        <Input
          label="Name"
          value={form.name}
          onChange={handleChange("name")}
        />
        <Input
          label="Age"
          type="number"
          min={3}
          max={18}
          value={form.age}
          onChange={handleChange("age")}
        />
        <Input
          label="Grade / Class"
          value={form.grade}
          onChange={handleChange("grade")}
        />
        <div className="md:col-span-3 flex justify-end">
          <Button type="submit">
            {editingId ? "Update child" : "Add child"}
          </Button>
        </div>
      </form>

      <div className="rounded-lg border bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Age</th>
              <th className="px-3 py-2 text-left">Grade</th>
              <th className="px-3 py-2 text-left">Active books</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {children.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-3 py-4 text-center text-slate-500"
                >
                  No children yet. Add a child profile above.
                </td>
              </tr>
            )}
            {children.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="px-3 py-2">{c.name}</td>
                <td className="px-3 py-2">{c.age}</td>
                <td className="px-3 py-2">{c.grade}</td>
                <td className="px-3 py-2">{countBorrowings(c.id)}</td>
                <td className="px-3 py-2 text-right space-x-2">
                  <Button
                    variant="secondary"
                    className="px-2 py-1 text-xs"
                    onClick={() => handleEdit(c)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="secondary"
                    className="px-2 py-1 text-xs text-red-600 border-red-200"
                    onClick={() => handleDelete(c.id)}
                  >
                    Remove
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
