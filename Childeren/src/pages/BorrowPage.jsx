import { useState, useMemo } from "react";
import { useLibrary } from "../state/LibraryContext.jsx";
import Button from "../components/Button.jsx";
import { Input } from "../components/Input.jsx";
import { Select } from "../components/Select.jsx";

export default function BorrowPage() {
  const { children, books, borrowings, dispatch } = useLibrary();
  const [childId, setChildId] = useState("");
  const [bookId, setBookId] = useState("");
  const [borrowDate, setBorrowDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString().slice(0, 10)
  );
  const [error, setError] = useState("");

  const activeBorrowings = borrowings.filter((b) => !b.returnDate);

  const activeByChild = useMemo(
    () =>
      activeBorrowings.filter((b) => (childId ? b.childId === childId : true)),
    [activeBorrowings, childId]
  );

  function handleBorrow(e) {
    e.preventDefault();
    setError("");
    if (!childId || !bookId) {
      setError("Select child and book.");
      return;
    }
    const child = children.find((c) => c.id === childId);
    const book = books.find((b) => b.id === bookId);
    if (!child || !book) return;

    if (child.age < book.minAge || child.age > book.maxAge) {
      setError("Selected book is not age appropriate.");
      return;
    }
    const childActive = activeBorrowings.filter((b) => b.childId === childId);
    if (childActive.length >= 5) {
      setError("Borrowing limit reached (5 books).");
      return;
    }
    if (book.availableCopies <= 0) {
      setError("No copies available.");
      return;
    }

    dispatch({
      type: "BORROW_BOOK",
      payload: { childId, bookId, borrowDate, dueDate },
    });
  }

  function handleReturn(id) {
    const date = new Date().toISOString().slice(0, 10);
    dispatch({ type: "RETURN_BOOK", payload: { borrowingId: id, returnDate: date } });
  }

  function formatName(id, list) {
    const item = list.find((i) => i.id === id);
    return item ? item.name || item.title : "Unknown";
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Borrow & return books</h1>

      <form
        onSubmit={handleBorrow}
        className="grid gap-3 rounded-lg border bg-white p-4 md:grid-cols-4"
      >
        <Select
          label="Child"
          value={childId}
          onChange={(e) => setChildId(e.target.value)}
        >
          <option value="">Select child</option>
          {children.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} (Age {c.age})
            </option>
          ))}
        </Select>
        <Select
          label="Book"
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
        >
          <option value="">Select book</option>
          {books.map((b) => (
            <option key={b.id} value={b.id}>
              {b.title} ({b.availableCopies} left)
            </option>
          ))}
        </Select>
        <Input
          label="Borrow date"
          type="date"
          value={borrowDate}
          onChange={(e) => setBorrowDate(e.target.value)}
        />
        <Input
          label="Due date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        {error && (
          <p className="md:col-span-4 text-sm text-red-500">{error}</p>
        )}
        <div className="md:col-span-4 flex justify-end">
          <Button type="submit">Borrow book</Button>
        </div>
      </form>

      <div className="rounded-lg border bg-white">
        <div className="flex items-center justify-between px-3 py-2 border-b bg-slate-50">
          <p className="text-sm font-medium">Active borrowings</p>
          <Select
            value={childId}
            onChange={(e) => setChildId(e.target.value)}
          >
            <option value="">All children</option>
            {children.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </div>
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-2 text-left">Child</th>
              <th className="px-3 py-2 text-left">Book</th>
              <th className="px-3 py-2 text-left">Borrowed</th>
              <th className="px-3 py-2 text-left">Due</th>
              <th className="px-3 py-2 text-left">Status</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {activeByChild.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-3 py-4 text-center text-slate-500"
                >
                  No active borrowings.
                </td>
              </tr>
            )}
            {activeByChild.map((b) => {
              const overdue = new Date(b.dueDate) < new Date();
              return (
                <tr key={b.id} className="border-t">
                  <td className="px-3 py-2">
                    {formatName(b.childId, children)}
                  </td>
                  <td className="px-3 py-2">
                    {formatName(b.bookId, books)}
                  </td>
                  <td className="px-3 py-2">{b.borrowDate}</td>
                  <td className="px-3 py-2">{b.dueDate}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        overdue
                          ? "bg-red-100 text-red-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {overdue ? "Overdue" : "On time"}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-right">
                    <Button
                      variant="secondary"
                      className="px-3 py-1 text-xs"
                      onClick={() => handleReturn(b.id)}
                    >
                      Return
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
