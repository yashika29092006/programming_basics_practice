import React from "react";
import { useFormik } from "formik";
import * as yup from "yup";

function Contact() {
  // yup validation
  const validationSchema = yup.object({
    contactName: yup.string().min(5, "min 5 character").max(20).required(),
    contactEmail: yup.string().email().required(),
    contactMessage: yup.string().max(500).optional(),
    age: yup.number().required().integer().positive(),
  });
  // form validation
  const formik = useFormik({
    initialValues: {
      contactName: "",
      contactEmail: "",
      contactMessage: "",
      age: 0,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });

  // async function updateData(inputs) {
  //   try {
  //     const res = await
  //   }
  // }
  return (
    <div>
      <h1>Contact Me</h1>
      <form onSubmit={formik.handleSubmit}>
        <div className="form-div">
          <label htmlFor="contactName">Contact Name</label>
          <input
            type="text"
            id="contactName"
            name="contactName"
            placeholder="enter you name"
            onChange={formik.handleChange}
            value={formik.values.contactName}
            onBlur={formik.handleBlur}
          ></input>
        </div>
        {formik.errors.contactName && formik.touched.contactName ? (
          <div className="error">{formik.errors.contactName}</div>
        ) : (
          ""
        )}
        <div className="form-div">
          <label htmlFor="contactEmail">Contact email</label>
          <input
            type="text"
            id="contactEmail"
            name="contactEmail"
            placeholder="enter your email"
            onChange={formik.handleChange}
            value={formik.values.contactEmail}
            onBlur={formik.handleBlur}
          ></input>
        </div>
        {formik.errors.contactEmail && formik.touched.contactEmail ? (
          <div className="error">{formik.errors.contactEmail}</div>
        ) : (
          ""
        )}
        <div className="form-div">
          <label htmlFor="contactMessage">Message</label>
          <textarea type="text" id="contactMessage" name="contactMessage" />
        </div>
        {formik.errors.contactMessage && formik.touched.contactMessage ? (
          <div className="error">{formik.errors.contactMessage}</div>
        ) : (
          ""
        )}
        <div className="form-div">
          <label htmlFor="age">Age</label>
          <input
            type="number"
            id="age"
            placeholder="enter your age"
            onChange={formik.handleChange}
            value={formik.values.age}
            onBlur={formik.handleBlur}
          ></input>
        </div>
        {formik.errors.age && formik.touched.age ? (
          <div className="error">{formik.errors.age}</div>
        ) : (
          ""
        )}
        <button type="sumbit" className="sumbit">
          Sumbit Form
        </button>
      </form>
    </div>
  );
}
export default Contact;
