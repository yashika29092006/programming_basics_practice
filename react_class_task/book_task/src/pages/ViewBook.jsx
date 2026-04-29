import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Books from "./Books";
import { BookContext } from "../context/BookContext";

function ViewBook() {
    let { BookId } = useParams();
    console.log(BookId)

    const navigate = useNavigate();
    const { books } = useContext(BookContext);

    const book = books.find((b) => b.id === parseInt(BookId));
    const handleGoBack = () => navigate("/books");// google tab when you give -1 it is similr to back btn

    if (!book) {
        return (
            <div>
                <h1>Book Not Found</h1>
                <button onClick={handleGoBack}>Go Back</button>
            </div>
        )
    }

    return (
        <div>
            <h1>View Book Number - {BookId}</h1>
            <div className="card">
                <img className="image" src={book.poster} alt={book.name} />
                <div>
                    <h2>{book.name }</h2>
                    <span>Rating: {book.rating }</span>

                </div>
                <div className="summary">{book.summary}</div>
                <button onClick={handleGoBack}>Go Back</button>
            </div>

        </div>
    )
}
export default ViewBook;