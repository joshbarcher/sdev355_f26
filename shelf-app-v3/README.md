# shelf-w81

The Shelf at the end of **w8.1 React Hook Form**. Built 2026-11-13 from
`shelf-w72` (the September state of this folder is in git history; it carried
SortSelect, ShelfContext and a `BookForm` the w7.2 rebuild no longer has).

```bash
npm install
cd ../shelf-api && npm run dev      # REQUIRED: http://localhost:4000
npm run dev
```

## What changed from shelf-w72

| | |
|---|---|
| `react-hook-form` | **7.88.0** in `package.json` |
| `App.jsx` | a `books/new` route renders `AddBook` (a fixed segment, so it ranks above `books/:id`) |
| `Shelf.jsx` | the inline `<AddBook />` is gone; a **Add a book** link to `/books/new` takes its place |
| `AddBook.jsx` | a page: `useForm()`, five registered fields (title, author, status, rating, notes), `handleSubmit(saveBook)`. `saveBook` dispatches `book_added` with a `crypto.randomUUID()` id and navigates to `/books` |
| `styles.css` | `.add-link`, `.book-page`, `.book-form`, `.field`, `.field-label`, `.input`, `.book-form-submit` |

## The steps the deck walks through

The deck's code panels are copied from these, each run in the browser on
2026-11-13 (`.work/w8/stages/`, not in git — rebuild them from the deck's patch
docstring if needed):

| | |
|---|---|
| S1 | AddBook on its own page, one controlled Title field, `navigate("/books")` |
| S2 | + a controlled Author field |
| S3 | Title uncontrolled: `titleRef`, read at submit |
| S4a | `useForm`, Title and Author registered, **no onSubmit** — the browser submits the form itself (`/books/new?title=...`) |
| S4b | + Status, Rating, Notes |
| S4c | `handleSubmit(saveBook)`, `saveBook` logging |
| final | this folder |

## Measured, not asserted

- Controlled fields: two render logs per keystroke in dev (StrictMode).
  With React Hook Form: none while typing; 6 logs (3 renders) while loading.
- `rating` arrives as the string `"4"`.
- `{...register}` without the parentheses drops `title`, and the shelf page
  then crashes on `book.title.toLowerCase()`.
- `min="1" max="5"` make the browser refuse to submit 900 ("Value must be less
  than or equal to 5.").
- A new book is the 16th, so it is on the **last** page of the shelf.

## Deliberately not done

Nothing checks the values, and nothing is sent to the API: a book with an empty
title can be added. That is w8.2.
