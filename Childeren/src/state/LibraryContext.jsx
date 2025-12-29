import { createContext, useContext, useReducer, useEffect } from "react";
import { v4 as uuid } from "uuid";

const LibraryContext = createContext();

const LS_KEY = "children-library-state-v1";

const initialState = {
  parentName: "Demo Parent",
  books: [],
  children: [],
  borrowings: [],
  fines: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw);
    return { ...initialState, ...parsed };
  } catch {
    return initialState;
  }
}

function saveState(state) {
  localStorage.setItem(LS_KEY, JSON.stringify(state));
}

function calcFine(dueDate, returnDate) {
  const d1 = new Date(dueDate);
  const d2 = new Date(returnDate);
  const diff = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff * 5 : 0; // 5 per day
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK":
      return { ...state, books: [...state.books, { ...action.payload, id: uuid() }] };
    case "UPDATE_BOOK":
      return {
        ...state,
        books: state.books.map((b) =>
          b.id === action.payload.id ? { ...b, ...action.payload } : b
        ),
      };
    case "DELETE_BOOK":
      return {
        ...state,
        books: state.books.filter((b) => b.id !== action.payload),
      };
    case "ADD_CHILD":
      return {
        ...state,
        children: [...state.children, { ...action.payload, id: uuid() }],
      };
    case "UPDATE_CHILD":
      return {
        ...state,
        children: state.children.map((c) =>
          c.id === action.payload.id ? { ...c, ...action.payload } : c
        ),
      };
    case "DELETE_CHILD":
      return {
        ...state,
        children: state.children.filter((c) => c.id !== action.payload),
      };
    case "BORROW_BOOK": {
      const { childId, bookId, borrowDate, dueDate } = action.payload;

      // business rules
      const child = state.children.find((c) => c.id === childId);
      const book = state.books.find((b) => b.id === bookId);
      if (!child || !book) return state;

      const activeForChild = state.borrowings.filter(
        (b) => b.childId === childId && !b.returnDate
      );
      if (activeForChild.length >= 5) return state;

      if (child.age < book.minAge || child.age > book.maxAge) return state;

      if (book.availableCopies <= 0) return state;

      const borrowing = {
        id: uuid(),
        childId,
        bookId,
        borrowDate,
        dueDate,
        returnDate: null,
        fine: 0,
      };

      const books = state.books.map((b) =>
        b.id === bookId ? { ...b, availableCopies: b.availableCopies - 1 } : b
      );

      return { ...state, books, borrowings: [...state.borrowings, borrowing] };
    }
    case "RETURN_BOOK": {
      const { borrowingId, returnDate } = action.payload;
      const borrowing = state.borrowings.find((b) => b.id === borrowingId);
      if (!borrowing || borrowing.returnDate) return state;

      const fineAmount = calcFine(borrowing.dueDate, returnDate);

      const borrowings = state.borrowings.map((b) =>
        b.id === borrowingId
          ? { ...b, returnDate, fine: fineAmount }
          : b
      );

      const fines =
        fineAmount > 0
          ? [
              ...state.fines,
              {
                id: uuid(),
                childId: borrowing.childId,
                bookId: borrowing.bookId,
                borrowingId,
                amount: fineAmount,
                paid: false,
              },
            ]
          : state.fines;

      const books = state.books.map((b) =>
        b.id === borrowing.bookId
          ? { ...b, availableCopies: b.availableCopies + 1 }
          : b
      );

      return { ...state, borrowings, fines, books };
    }
    case "PAY_FINE":
      return {
        ...state,
        fines: state.fines.map((f) =>
          f.id === action.payload ? { ...f, paid: true } : f
        ),
      };
    default:
      return state;
  }
}

export function LibraryProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const value = {
    ...state,
    dispatch,
    parentName: state.parentName,
  };

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error("useLibrary must be used inside LibraryProvider");
  return ctx;
}
