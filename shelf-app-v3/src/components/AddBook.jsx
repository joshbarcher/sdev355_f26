import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useBooks } from "../context/BooksContext.jsx";
import { STATUSES, LABELS } from "./StatusTag.jsx";

function AddBook() {
  const { register, handleSubmit, watch, formState } = useForm();
  const { dispatch } = useBooks();
  const navigate = useNavigate();
  const status = watch("status");
  const errors = formState.errors;

  function saveBook(data) {
    const book = { id: crypto.randomUUID(), ...data, tags: [] };

    dispatch({ type: "book_added", book });
    navigate("/books");
  }

  return (
    <section className="book-page">
      <h2>Add a book</h2>

      <form className="book-form" onSubmit={handleSubmit(saveBook)}>
        <div className="field">
          <label className="field-label" htmlFor="title">Title</label>
          <input id="title" className="input" 
            {...register("title", { 
              required: "Enter a title",
              validate: data => {
                if (data && data.length > 4 && data.length <= 20) {
                  return true;
                } else {
                  return "Enter a title between 4-20 chars"
                }
              }
            })} />

            {errors.title && <p className="field-error">{errors.title.message}</p>}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="author">Author</label>
          <input id="author" className="input" 
            {...register("author", { required: "Enter an author" })} />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="status">Status</label>
          <select id="status" className="input" 
            {...register("status", { required: "Enter a status" })}>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {LABELS[status]}
              </option>
            ))}
          </select>
        </div>

        { /* is the status field not "want" */}
        {status !== "want" &&
          <div className="field">
            <label className="field-label" htmlFor="rating">Rating</label>
            <input
              id="rating"
              className="input"
              type="number"
              min="1"
              max="5"
              {...register("rating", { required: "Enter a rating" })}
            />
          </div>
        }

        <div className="field">
          <label className="field-label" htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            className="input"
            rows="4"
            {...register("notes")}
          />
        </div>

        <button className="book-form-submit">Add book</button>
      </form>
    </section>
  );
}

export default AddBook;
