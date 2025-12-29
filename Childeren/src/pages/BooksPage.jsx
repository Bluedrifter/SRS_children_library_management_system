import { useState } from "react";
import { useLibrary } from "../state/LibraryContext.jsx";
import Button from "../components/Button.jsx";
import { Input } from "../components/Input.jsx";
import { Select } from "../components/Select.jsx";

export default function BooksPage() {
  const { books, dispatch } = useLibrary();

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    minAge: 5,
    maxAge: 15,
    copies: 1,
  });

  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  function resetForm() {
    setForm({
      title: "",
      author: "",
      category: "",
      minAge: 5,
      maxAge: 15,
      copies: 1,
    });
    setEditingId(null);
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title || !form.author || !form.category) {
      setError("Please fill all required fields.");
      return;
    }

    const payload = {
      title: form.title,
      author: form.author,
      category: form.category,
      minAge: Number(form.minAge),
      maxAge: Number(form.maxAge),
      totalCopies: Number(form.copies),
      availableCopies: Number(form.copies),
    };

    if (editingId) {
      dispatch({
        type: "UPDATE_BOOK",
        payload: { ...payload, id: editingId },
      });
    } else {
      dispatch({ type: "ADD_BOOK", payload });
    }

    resetForm();
  }

  function handleEdit(book) {
    setEditingId(book.id);
    setForm({
      title: book.title,
      author: book.author,
      category: book.category,
      minAge: book.minAge,
      maxAge: book.maxAge,
      copies: book.totalCopies,
    });
  }

  function handleDelete(id) {
    if (confirm("Delete this book?")) {
      dispatch({ type: "DELETE_BOOK", payload: id });
    }
  }

  return (
    <div className="space-y-8">
      {/* PAGE HEADER */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow">
        <h1 className="text-2xl font-bold">Book Catalog</h1>
        <p className="text-sm opacity-90">
          Manage age-appropriate books for children
        </p>
      </div>

      {/* FORM CARD */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white p-6 shadow-sm space-y-4"
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Input
            label="Title"
            value={form.title}
            onChange={handleChange("title")}
          />
          <Input
            label="Author"
            value={form.author}
            onChange={handleChange("author")}
          />
          <Select
            label="Category"
            value={form.category}
            onChange={handleChange("category")}
          >
            <option value="">Select category</option>
            <option value="Picture book">Picture book</option>
            <option value="Fantasy">Fantasy</option>
            <option value="STEM">STEM</option>
            <option value="Biography">Biography</option>
            <option value="Other">Other</option>
          </Select>

          <Input
            label="Min age"
            type="number"
            min={3}
            max={18}
            value={form.minAge}
            onChange={handleChange("minAge")}
          />
          <Input
            label="Max age"
            type="number"
            min={3}
            max={18}
            value={form.maxAge}
            onChange={handleChange("maxAge")}
          />
          <Input
            label="Copies"
            type="number"
            min={1}
            value={form.copies}
            onChange={handleChange("copies")}
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="flex justify-end gap-3">
          {editingId && (
            <Button variant="secondary" onClick={resetForm}>
              Cancel
            </Button>
          )}
          <Button type="submit">
            {editingId ? "Update book" : "Add book"}
          </Button>
        </div>
      </form>

      {/* TABLE */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Author</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Age</th>
              <th className="px-4 py-3 text-left">Available</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {books.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-6 text-center text-slate-500"
                >
                  No books added yet.
                </td>
              </tr>
            )}

            {books.map((b) => (
              <tr
                key={b.id}
                className="border-t hover:bg-slate-50 transition"
              >
                <td className="px-4 py-3 font-medium">{b.title}</td>
                <td className="px-4 py-3">{b.author}</td>
                <td className="px-4 py-3">{b.category}</td>
                <td className="px-4 py-3">
                  {b.minAge} – {b.maxAge}
                </td>
                <td className="px-4 py-3">
                  {b.availableCopies}/{b.totalCopies}
                </td>
                <td className="px-4 py-3 text-right space-x-2">
                  <Button
                    variant="secondary"
                    className="px-3 py-1 text-xs"
                    onClick={() => handleEdit(b)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="secondary"
                    className="px-3 py-1 text-xs text-red-600 border-red-200"
                    onClick={() => handleDelete(b.id)}
                  >
                    Delete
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
