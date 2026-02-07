import {
Table,
TableBody,
TableCell,
TableHead,
TableRow,
IconButton,
Paper
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";


export default function UserTable({ users, onEdit, onDelete }: any) {
if (!users || users.length === 0) {
return <Paper sx={{ p: 2 }}><Paper sx={{ p: 4, textAlign: "center", opacity: 0.7 }}>
  No users yet — add your first user above
</Paper></Paper>;
}


const columns = Object.keys(users[0]).filter((k) => k !== "id");


return (
<Paper
  elevation={5}
  sx={{
    borderRadius: 4,
    overflow: "hidden"
  }}
>
<Table>
<TableHead
  sx={{
    background: "#ede7ff"
  }}
>
<TableRow>
{columns.map((c) => (
<TableCell key={c}>{c}</TableCell>
))}
<TableCell>Actions</TableCell>
</TableRow>
</TableHead>
<TableBody>
{users.map((u: any) => (
<TableRow key={u.id}>
{columns.map((c) => (
<TableCell key={c}>{u[c]}</TableCell>
))}
<TableCell>
<IconButton  color="primary"  size="small"  sx={{ "&:hover": { transform: "scale(1.15)" } }}
onClick={() => onEdit(u)}>
<EditIcon />
</IconButton>
<IconButton color="error"  size="small"  sx={{ "&:hover": { transform: "scale(1.15)" } }}
onClick={() => onDelete(u.id)}>
<DeleteIcon />
</IconButton>
</TableCell>
</TableRow>
))}
</TableBody>
</Table>
</Paper>
);
}