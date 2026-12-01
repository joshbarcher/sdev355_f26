import { createContext, useContext, useEffect, useReducer } from "react";

import { API } from "../api.js";
import { booksReducer, initialBooks } from "../state/booksReducer.js";

export const BooksContext = createContext(null);

export function BooksProvider({ children }) {
  const [state, dispatch] = useReducer(booksReducer, initialBooks);
  const { books, loading, error, currentId } = state;

  useEffect(() => {
    if (!loading) return;

    let ignore = false;

    async function load() {
      try {
        const res = await fetch(API);
        if (!res.ok) throw new Error(`the server answered ${res.status}`);
        const books = await res.json();
        if (!ignore) dispatch({ type: "books_loaded", books });
      } catch (err) {
        console.error(err);
        if (!ignore) dispatch({ type: "load_failed", error: err.message });
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [loading]);

  return (
    <BooksContext value={{ books, loading, error, currentId, dispatch }}>
      {children}
    </BooksContext>
  );
}

export function useBooks() {
  const value = useContext(BooksContext);

  if (value === null) {
    throw new Error("useBooks must be used inside a BooksProvider");
  }

  return value;
}
