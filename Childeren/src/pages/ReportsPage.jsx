import { useMemo, useState } from "react";
import { useLibrary } from "../state/LibraryContext.jsx";

export default function ReportsPage() {
  const { books, children, borrowings, fines } = useLibrary();
  const [query, setQuery] = useState("");

  const filteredBooks = useMemo(() => {
    const q = query.toLowerCase();
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
    );
  }, [books, query]);

  function countBorrowed(bookId) {
    return borrowings.filter((b) => b.bookId === bookId).length;
  }

  function childName(id) {
    const c = children.find((x) => x.id === id);
    return c ? c.name : "Unknown";
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Reports & insights</h1>

      <div className="rounded-lg border bg-white p-4 space-y-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <input
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 md:max-w-sm"
            placeholder="Search books by title, category, age group..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <p className="text-xs text-slate-500">
            Total borrowings:{" "}
            <span className="font-semibold">
              {borrowings.length}
            </span>{" "}
            | Children:{" "}
            <span className="font-semibold">
              {children.length}
            </span>
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-3 py-2 text-left">Book</th>
                <th className="px-3 py-2 text-left">Category</th>
                <th className="px-3 py-2 text-left">Age</th>
                <th className="px-3 py-2 text-left">Times borrowed</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-3 py-4 text-center text-slate-500"
                  >
                    No books match this search.
                  </td>
                </tr>
              )}
              {filteredBooks.map((b) => (
                <tr key={b.id} className="border-t">
                  <td className="px-3 py-2">{b.title}</td>
                  <td className="px-3 py-2">{b.category}</td>
                  <td className="px-3 py-2">
                    {b.minAge} – {b.maxAge}
                  </td>
                  <td className="px-3 py-2">{countBorrowed(b.id)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-lg border bg-white">
        <div className="px-3 py-2 border-b bg-slate-50 text-sm font-medium">
          Age‑group usage (children & fines)
        </div>
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-2 text-left">Child</th>
              <th className="px-3 py-2 text-left">Age</th>
              <th className="px-3 py-2 text-left">Borrowings</th>
              <th className="px-3 py-2 text-left">Fines</th>
            </tr>
          </thead>
          <tbody>
            {children.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-3 py-4 text-center text-slate-500"
                >
                  No child data available.
                </td>
              </tr>
            )}
            {children.map((c) => {
              const childBorrowings = borrowings.filter(
                (b) => b.childId === c.id
              );
              const childFines = fines.filter((f) => f.childId === c.id);
              const totalFine = childFines.reduce(
                (sum, f) => sum + f.amount,
                0
              );
              return (
                <tr key={c.id} className="border-t">
                  <td className="px-3 py-2">{c.name}</td>
                  <td className="px-3 py-2">{c.age}</td>
                  <td className="px-3 py-2">{childBorrowings.length}</td>
                  <td className="px-3 py-2">
                    ₹ {totalFine}{" "}
                    {childFines.some((f) => !f.paid) && (
                      <span className="ml-1 text-xs text-red-500">
                        (unpaid)
                      </span>
                    )}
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
