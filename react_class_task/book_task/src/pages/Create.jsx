import React, { useContext } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { BookContext } from "../context/BookContext";

function Create() {
  const { addBook } = useContext(BookContext);
  const navigate = useNavigate();

  // Yup Validation Schema
  const validationSchema = yup.object({
    bookName: yup
      .string()
      .min(3, "Book name must be at least 3 characters")
      .max(30, "Book name should not exceed 30 characters")
      .required("Book name is required"),

    posterUrl: yup
      .string()
      .url("Enter a valid Poster URL")
      .required("Poster URL is required"),

    bookRating: yup
      .number()
      .min(0, "Rating must be at least 0")
      .max(10, "Rating cannot exceed 10")
      .required("Rating is required"),

    bookSummary: yup
      .string()
      .min(10, "Summary must be at least 10 characters")
      .max(500, "Summary should not exceed 500 characters")
      .required("Summary is required"),
  });

  // Formik Form Setup
  const formik = useFormik({
    initialValues: {
      bookName: "",
      posterUrl: "",
      bookRating: "",
      bookSummary: "",
    },

    validationSchema: validationSchema,

    onSubmit: (values) => {
      addBook({
        name: values.bookName,
        poster: values.posterUrl,
        rating: Number(values.bookRating),
        summary: values.bookSummary,
      });
      alert("Book Added Successfully!");
      navigate("/books"); 
    },
  });

  return (
    <div className="form-container">
      <h1>Create New Book </h1>

      <form onSubmit={formik.handleSubmit}>
        {/* Book Name */}
        <div className="form-div">
          <label htmlFor="bookName">Book Name</label>
          <input
            type="text"
            id="bookName"
            name="bookName"
            placeholder="Enter Book Name"
            onChange={formik.handleChange}
            value={formik.values.bookName}
            onBlur={formik.handleBlur}
          />
        </div>

        {formik.errors.bookName && formik.touched.bookName && (
          <div className="error">{formik.errors.bookName}</div>
        )}

        {/* Poster URL */}
        <div className="form-div">
          <label htmlFor="posterUrl">Poster URL</label>
          <input
            type="text"
            id="posterUrl"
            name="posterUrl"
            placeholder="Enter Poster Image URL"
            onChange={formik.handleChange}
            value={formik.values.posterUrl}
            onBlur={formik.handleBlur}
          />
        </div>

        {formik.errors.posterUrl && formik.touched.posterUrl && (
          <div className="error">{formik.errors.posterUrl}</div>
        )}

        {/* Book Rating */}
        <div className="form-div">
          <label htmlFor="bookRating">Book Rating</label>
          <input
            type="number"
            id="bookRating"
            name="bookRating"
            placeholder="Enter Rating (0 - 10)"
            onChange={formik.handleChange}
            value={formik.values.bookRating}
            onBlur={formik.handleBlur}
          />
        </div>

        {formik.errors.bookRating && formik.touched.bookRating && (
          <div className="error">{formik.errors.bookRating}</div>
        )}

        {/* Book Summary */}
        <div className="form-div">
          <label htmlFor="bookSummary">Book Summary</label>
          <textarea
            id="bookSummary"
            name="bookSummary"
            placeholder="Enter Book Summary"
            rows="4"
            onChange={formik.handleChange}
            value={formik.values.bookSummary}
            onBlur={formik.handleBlur}
          />
        </div>

        {formik.errors.bookSummary && formik.touched.bookSummary && (
          <div className="error">{formik.errors.bookSummary}</div>
        )}

        {/* Submit Button */}
        <button type="submit" className="submit">
          Add Book
        </button>
      </form>
    </div>
  );
}

export default Create;
