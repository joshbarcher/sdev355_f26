import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { STATUSES, LABELS } from "./StatusTag.jsx";

function AddBook() {
    const { register, handleSubmit } = useForm();
    const { data: books, setData: setBooks } = useContext(BookContext);
    const navigate = useNavigate();

    function addBook(data) {
        const book = {
            id: crypto.randomUUID(),
            title: data.title.trim(),
            author: data.author.trim(),
            status: "want",
            tags: [],
        };

        setBooks([...books, book]);
        navigate("/books");
    }


	return (
		<section className="book-page">
			<h2>Add a book</h2>

			<form className="book-form" onSubmit={handleSubmit(addBook)}>
				<div className="field">
					<label className="field-label" htmlFor="title">Title</label>
					<input id="title" className="input" {...register("title")} />
				</div>

				<div className="field">
					<label className="field-label" htmlFor="author">Author</label>
					<input id="author" className="input" {...register("author")} />
				</div>

				<div className="field">
					<label className="field-label" htmlFor="status">Status</label>
					<select id="status" className="input" {...register("status")}>
						{STATUSES.map((status) => (
							<option key={status} value={status}>
								{LABELS[status]}
							</option>
						))}
					</select>
				</div>

				<div className="field">
					<label className="field-label" htmlFor="rating">Rating</label>
					<input
						id="rating"
						className="input"
						type="number"
						min="1"
						max="5"
						{...register("rating")}
					/>
				</div>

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
