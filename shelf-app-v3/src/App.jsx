import { Routes, Route } from "react-router";

import { BooksProvider } from "./context/BooksContext.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./components/Home.jsx";
import Shelf from "./components/Shelf.jsx";
import BookDetail from "./components/BookDetail.jsx";
import AddBook from "./components/AddBook.jsx";
import StatusList from "./components/StatusList.jsx";
import About from "./components/About.jsx";
import NotFound from "./components/NotFound.jsx";
import OldShelf from "./components/OldShelf.jsx";

function App() {
  return (
    <BooksProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="books" element={<Shelf />} />
          <Route
            path="books/reading"
            element={<StatusList status="reading" title="Currently reading" />}
          />
          <Route
            path="books/want"
            element={<StatusList status="want" title="Want to read" />}
          />
          <Route
            path="books/done"
            element={<StatusList status="finished" title="Finished" />}
          />
          <Route path="books/new" element={<AddBook />} />
          <Route path="books/:id" element={<BookDetail />} />
          <Route path="about" element={<About />} />
          <Route path="shelf" element={<OldShelf />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BooksProvider>
  );
}

export default App;
