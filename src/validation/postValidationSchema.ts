
import * as Yup from "yup";

export const postValidationSchema = Yup.object({
  content: Yup.string()
    .trim()
    .required("Post content is required")
    .min(10, "Minimum 10 characters required")
    .max(3000, "Maximum 3000 characters allowed"),

  scheduledDate: Yup.string()
    .required("Please select a date"),

  scheduledTime: Yup.string()
    .required("Please select a time"),
});
