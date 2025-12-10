import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import FormField from "./FormField";

interface FormValues {
  username: string;
  comment: string;
}

const validationSchema = Yup.object<FormValues>({
  username: Yup.string()
    .max(15, "Must be 15 characters or less")
    .required("Username is required"),
  comment: Yup.string()
    .min(20, "Comment must be at least 20 characters")
    .max(200, "Comment cannot exceed 200 characters")
    .required("Comment is required"),
});

const FormValidation: React.FC = () => {
  const formik = useFormik<FormValues>({
    initialValues: {
      username: "",
      comment: "",
    },
    validationSchema: validationSchema,
    onSubmit: (values, { setSubmitting, resetForm }) => {
      setTimeout(() => {
        alert(JSON.stringify(values, null, 2));
        resetForm();
        setSubmitting(false);
      }, 400);
    },
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-xl rounded-lg">
      <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
        Form Validation
      </h2>
      <form onSubmit={formik.handleSubmit}>
        <FormField
          label="Username"
          id="username"
          type="text"
          placeholder="Enter username"
          formik={formik}
        />

        <FormField
          label="Comment"
          id="comment"
          type="textarea"
          rows={4}
          placeholder="Enter a detailed comment (min 20 chars)"
          formik={formik}
        />

        <button
          type="submit"
          disabled={formik.isSubmitting || !formik.isValid}
          className={`
            w-full py-2 mt-6 font-semibold rounded-md transition duration-150 ease-in-out
            ${
              formik.isSubmitting || !formik.isValid
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }
          `}
        >
          {formik.isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default FormValidation;
