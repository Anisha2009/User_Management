import * as yup from "yup";
import type { UserFormData } from "../types/User";

export function buildSchema(): yup.ObjectSchema<UserFormData> {
  return yup.object({
    firstName: yup.string().required("First Name is required"),
    lastName: yup.string().required("Last Name is required"),
    phone: yup
      .string()
      .required("Phone is required")
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits"),
    email: yup
      .string()
      .required("Email is required")
      .email("Invalid email format")
  });
}
