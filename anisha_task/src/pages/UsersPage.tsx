import { useEffect, useState } from "react";
import { Alert, CircularProgress } from "@mui/material";
import UserForm from "../components/UserForm";
import UserTable from "../components/UserTable";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from "../api/userApi";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<any>(null);

  // ✅ LOAD USERS — runs once only
  useEffect(() => {
    loadUsers();
  }, []);

  {editing && (
  <Alert severity="info" sx={{ mb: 2 }}>
    Editing user — update details and click Update User
  </Alert>
)}
  const loadUsers = async () => {
    try {
      setLoading(true);
      const res = await getUsers();
      setUsers(res.data || []);
      setError("");
    } catch (e) {
      console.error(e);
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data: any) => {
    try {
      setLoading(true);

      if (editing) {
        await updateUser(editing.id, data);
      } else {
        await createUser(data);
      }

      setEditing(null);
      setError("");
      await loadUsers();

    } catch (e) {
      console.error(e);
      setError("Save failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete user?")) return;
    await deleteUser(id);
    loadUsers();
  };

  return (
    <>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <UserForm
        onSubmit={handleSubmit}
        defaultValues={editing}
        loading={loading}
      />

      {loading ? (
        <CircularProgress />
      ) : (
        <UserTable
          users={users}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      )}
    </>
  );
}
