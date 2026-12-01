import { useBooks } from "../context/BooksContext.jsx";
import Panel from "./Panel.jsx";
import BookCard from "./BookCard.jsx";
import ShelfBody from "./ShelfBody.jsx";

function StatusList({ status, title }) {
  const { books, loading, error, dispatch } = useBooks();

  const shown = books.filter((book) => book.status === status);

  return (
    <ShelfBody
      loading={loading}
      error={error}
      books={books}
      onRetry={() => dispatch({ type: "load_started" })}
    >
      <Panel title={title}>
        {shown.map((book) => (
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
              dispatch({ type: "status_changed", id: book.id, status: next })
            }
          />
        ))}
      </Panel>
    </ShelfBody>
  );
}

export default StatusList;
