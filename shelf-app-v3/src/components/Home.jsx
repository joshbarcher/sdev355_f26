import { useBooks } from "../context/BooksContext.jsx";

function Home() {
  const { books } = useBooks();
  const finished = books.filter((book) => book.status === "finished").length;

  return (
    <section className="page">
      <h2 className="page-title">Welcome back</h2>
      <p className="page-lead">
        This is your reading list. The shelf itself is at /books.
      </p>
      <p className="page-lead">
        {finished} of {books.length} books finished.
      </p>
    </section>
  );
}

export default Home;
