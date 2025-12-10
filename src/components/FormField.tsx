import type { useFormik } from "formik";

interface FormValues {
  username: string;
  comment: string;
}
interface FieldProps {
  label: string;
  id: keyof FormValues;
  type: "text" | "textarea";
  placeholder: string;
  rows?: number;
  formik: ReturnType<typeof useFormik<FormValues>>;
}

const FormField: React.FC<FieldProps> = ({
  label,
  id,
  type,
  rows = 3,
  formik,
  ...props
}) => {
  const hasError = formik.touched[id] && formik.errors[id];
  const FieldElement = type === "textarea" ? "textarea" : "input";

  const baseClasses = `
    p-2 
    border 
    rounded-md 
    shadow-sm 
    focus:ring-blue-500 
    focus:border-blue-500 
    ${hasError ? "border-red-500" : "border-gray-300"}
  `;

  return (
    <div className="flex flex-row items-start mb-4">
      <label htmlFor={id} className="w-24 mr-4 pt-2 font-bold text-gray-700">
        {label}:
      </label>

      <FieldElement
        id={id}
        name={id}
        {...(type === "text" && { type: "text" })}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values[id]}
        rows={type === "textarea" ? rows : undefined}
        className={baseClasses}
        {...props}
      />

      <div className="w-32 ml-4 pt-2">
        {hasError ? (
          <div className="text-red-600 text-xs">{formik.errors[id]}</div>
        ) : null}
      </div>
    </div>
  );
};
export default FormField;
