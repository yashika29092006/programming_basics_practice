import React, { useContext } from "react";
import BookList from "../BookLists";
import { BookContext } from "../context/BookContext";

function Books() {
  const { books } = useContext(BookContext);

  return (
    <div className="books-grid">
      {books.map((book, index) => (
        <BookList
          key={index}
          name={book.name}
          poster={book.poster}
          rating={book.rating}
          summary={book.summary}
          BookId={book.id}
        />
      ))}
    </div>
  );
}

export default Books;
