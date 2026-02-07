import { yupResolver } from "@hookform/resolvers/yup";
import { Button, TextField, Paper, Box } from "@mui/material";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

import { buildSchema } from "../validation/buildSchema";
import { userFields } from "../config/userFields";
import type { User } from "../types/User";

type Props = {
  onSubmit: (data: User) => void;
  defaultValues?: User | null;
  loading?: boolean;
};

export default function UserForm({
  onSubmit,
  defaultValues,
  loading
}: Props) {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<User>({
    resolver: yupResolver(buildSchema())
  });

  // ✅ Prefill form when editing user changes
  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  const submitHandler = (data: User) => {
    onSubmit(data);
    reset(); // clear after submit
  };

  return (
    <Paper
  elevation={6}
  sx={{
    p: 4,
    mb: 5,
    borderRadius: 4,
    backdropFilter: "blur(6px)",
    background: "#ffffffee"
  }}
>
      <form onSubmit={handleSubmit(submitHandler)}>

        {/* ✅ Responsive grid layout */}
        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", sm: "1fr 1fr" }}
          gap={3}
        >
          {userFields.map((field) => (
            <TextField
                variant="outlined"
                    size="medium"
                    
                    sx={{
                        "& .MuiOutlinedInput-root": {
                        borderRadius: 3
                        }
                    }}
                key={field.name}
                fullWidth
                label={field.label}
                type={field.type}
                InputLabelProps={{ shrink: true }}
                {...register(field.name)}
                error={!!errors[field.name]}
                helperText={errors[field.name]?.message as string}
            />
            ))}

        </Box>

        {/* ✅ Dynamic button label */}
        <Button
  type="submit"
  variant="contained"
  size="large"
  sx={{
    mt: 3,
    px: 5,
    py: 1.4,
    fontWeight: 700,
    borderRadius: 3,
    textTransform: "none",
    boxShadow: "0 6px 18px rgba(108,92,231,.35)"
  }}
>
  
          {loading
            ? "Saving..."
            : defaultValues
              ? "Update User"
              : "Save User"}
        </Button>

      </form>
    </Paper>
  );
}
