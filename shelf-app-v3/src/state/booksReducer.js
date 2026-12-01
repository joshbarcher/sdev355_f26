export const initialBooks = {
  books: [],
  loading: true,
  error: null,
  currentId: null,
};

export function booksReducer(state, action) {
  switch (action.type) {
    case "load_started":
      return { ...state, loading: true, error: null };

    case "books_loaded":
      return { ...state, books: action.books, loading: false };

    case "load_failed":
      return { ...state, loading: false, error: action.error };

    case "status_changed":
      return {
        ...state,
        books: state.books.map((book) =>
          book.id === action.id ? { ...book, status: action.status } : book
        ),
        currentId: action.status === "reading" ? action.id : state.currentId,
      };

    case "book_added":
      return { ...state, books: [...state.books, action.book] };

    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
