import { useEffect, useReducer } from "react";
import { Link } from "react-router";

import { useBooks } from "../context/BooksContext.jsx";
import { useDebouncedValue } from "../hooks/useDebouncedValue.js";
import { viewReducer, initialView } from "../state/viewReducer.js";
import Header from "./Header.jsx";
import Panel from "./Panel.jsx";
import BookCard from "./BookCard.jsx";
import NowReading from "./NowReading.jsx";
import SearchBox from "./SearchBox.jsx";
import ShelfBody from "./ShelfBody.jsx";
import Pager from "./Pager.jsx";

const PAGE_SIZE = 5;

function Shelf() {
  const { books, loading, error, dispatch: booksDispatch } = useBooks();

  const [view, dispatch] = useReducer(viewReducer, initialView);
  const { query, page, hideFinished } = view;

  const settled = useDebouncedValue(query, 300);

  const matching = books.filter((book) =>
    book.title.toLowerCase().includes(settled.toLowerCase())
  );
  const shown = hideFinished
    ? matching.filter((book) => book.status !== "finished")
    : matching;

  const pageCount = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const visible = shown.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const finishedCount = books.filter((b) => b.status === "finished").length;

  useEffect(() => {
    document.title =
      query === ""
        ? `Shelf — ${shown.length} books`
        : `Shelf — ${shown.length} of ${books.length} shown`;
  }, [shown.length, books.length, query]);

  useEffect(() => {
    function handleKeyDown(event) {
      const typing = event.target.closest?.("input, textarea, select");
      if (typing) return;

      if (event.key === "f") {
        dispatch({ type: "hide_finished_toggled" });
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  function cards(list) {
    return list.map((book) => (
      <BookCard
        key={book.id}
        id={book.id}
        title={book.title}
        author={book.author}
        status={book.status}
        rating={book.rating}
        tags={book.tags}
        notes={book.notes}
        onStatusChange={(next) =>
          booksDispatch({ type: "status_changed", id: book.id, status: next })
        }
      />
    ));
  }

  return (
    <>
      <Header
        owner="Josh"
        bookCount={books.length}
        finishedCount={finishedCount}
        hideFinished={hideFinished}
        onHideFinishedChange={() => dispatch({ type: "hide_finished_toggled" })}
      />

      <NowReading />

      <SearchBox
        value={query}
        onChange={(value) => dispatch({ type: "query_changed", query: value })}
      />
      <p className="add-link">
        <Link to="/books/new">Add a book</Link>
      </p>

      <ShelfBody
        loading={loading}
        error={error}
        books={books}
        onRetry={() => booksDispatch({ type: "load_started" })}
      >
        <Panel title="Your books">{cards(visible)}</Panel>
        <Pager
          page={page}
          pageCount={pageCount}
          onChange={(next) => dispatch({ type: "page_changed", page: next })}
        />
      </ShelfBody>
    </>
  );
}

export default Shelf;
