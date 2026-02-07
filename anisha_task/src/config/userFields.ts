import type { UserFormData } from "../types/User";

type FieldConfig = {
  name: keyof UserFormData;
  label: string;
  type: string;
  required: boolean;
};

export const userFields: FieldConfig[] = [
  { name: "firstName", label: "First Name", type: "text", required: true },
  { name: "lastName", label: "Last Name", type: "text", required: true },
  { name: "phone", label: "Phone Number", type: "text", required: true },
  { name: "email", label: "Email Address", type: "email", required: true }
];