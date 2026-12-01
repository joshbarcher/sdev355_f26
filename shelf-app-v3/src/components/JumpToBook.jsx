import { useState } from "react";
import { useNavigate } from "react-router";

import { useBooks } from "../context/BooksContext.jsx";

function JumpToBook() {
  const [q, setQ] = useState("");
  const [notFound, setNotFound] = useState(false);
  const navigate = useNavigate();
  const { books } = useBooks();

  function handleSubmit(event) {
    event.preventDefault();
    const needle = q.trim().toLowerCase();
    if (needle === "") return;

    const hit = books.find((book) =>
      book.title.toLowerCase().includes(needle)
    );

    if (!hit) {
      setNotFound(true);
      return;
    }

    setQ("");
    navigate(`/books/${hit.id}`);
  }

  return (
    <form className="jump" onSubmit={handleSubmit}>
      <input
        className="jump-input"
        value={q}
        placeholder="Jump to a book…"
        onChange={(e) => {
          setQ(e.target.value);
          setNotFound(false);
        }}
      />
      <button className="jump-go">Go</button>
      {notFound && (
        <p className="jump-missed">No book here matches "{q}".</p>
      )}
    </form>
  );
}

export default JumpToBook;
