import { useLibrary } from "../state/LibraryContext.jsx";
import Button from "../components/Button.jsx";

export default function FinesPage() {
  const { fines, children, books, dispatch } = useLibrary();

  function nameById(id, list) {
    const item = list.find((x) => x.id === id);
    return item ? item.name || item.title : "Unknown";
  }

  const totalUnpaid = fines
    .filter((f) => !f.paid)
    .reduce((sum, f) => sum + f.amount, 0);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Fine management</h1>

      <div className="rounded-lg border bg-white p-4 flex items-center justify-between">
        <p className="text-sm text-slate-600">
          Total unpaid fines for your children
        </p>
        <p className="text-lg font-semibold text-red-600">
          ₹ {totalUnpaid}
        </p>
      </div>

      <div className="rounded-lg border bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-2 text-left">Child</th>
              <th className="px-3 py-2 text-left">Book</th>
              <th className="px-3 py-2 text-left">Amount</th>
              <th className="px-3 py-2 text-left">Status</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {fines.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-3 py-4 text-center text-slate-500"
                >
                  No fines yet.
                </td>
              </tr>
            )}
            {fines.map((f) => (
              <tr key={f.id} className="border-t">
                <td className="px-3 py-2">
                  {nameById(f.childId, children)}
                </td>
                <td className="px-3 py-2">
                  {nameById(f.bookId, books)}
                </td>
                <td className="px-3 py-2">₹ {f.amount}</td>
                <td className="px-3 py-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      f.paid
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {f.paid ? "Paid" : "Unpaid"}
                  </span>
                </td>
                <td className="px-3 py-2 text-right">
                  {!f.paid && (
                    <Button
                      variant="secondary"
                      className="px-3 py-1 text-xs"
                      onClick={() =>
                        dispatch({ type: "PAY_FINE", payload: f.id })
                      }
                    >
                      Mark paid
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
