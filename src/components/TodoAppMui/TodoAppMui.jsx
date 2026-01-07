import { useMemo, useState } from "react";
import {
  Container,
  TextField,
  Button,
  List,
  ListItem,
  Checkbox,
  IconButton,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Chip,
  Stack,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

export const TodoAppMui= () => {
  const [todos, setTodos] = useState([]);
  const [value, setValue] = useState("");
  const [filter, setFilter] = useState("all");

  const [editing, setEditing] = useState(null);
  const [editValue, setEditValue] = useState("");

  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter(t => !t.done);
    if (filter === "done") return todos.filter(t => t.done);
    return todos;
  }, [todos, filter]);

  const addTodo = () => {
    if (!value.trim()) return;
    setTodos(prev => [
      { id: Date.now(), title: value, done: false },
      ...prev,
    ]);
    setValue("");
  };

  const toggle = id => {
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, done: !t.done } : t)
    );
  };

  const remove = id => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const openEdit = todo => {
    setEditing(todo);
    setEditValue(todo.title);
  };

  const saveEdit = () => {
    setTodos(prev =>
      prev.map(t =>
        t.id === editing.id ? { ...t, title: editValue } : t
      )
    );
    setEditing(null);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h5" mb={2}>
        MUI Todo App{" "}
        <Chip
          label={`${todos.filter(t => t.done).length}/${todos.length} Done`}
          color="primary"
          size="small"
        />
      </Typography>

      <Stack direction="row" spacing={1} mb={2}>
        <TextField
          fullWidth
          size="small"
          value={value}
          placeholder="Введите задачу"
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addTodo()}
        />
        <Button variant="contained" onClick={addTodo}>
          +
        </Button>
      </Stack>

      <ToggleButtonGroup
        value={filter}
        exclusive
        onChange={(_, val) => val && setFilter(val)}
        sx={{ mb: 2 }}
      >
        <ToggleButton value="all">All</ToggleButton>
        <ToggleButton value="active">Active</ToggleButton>
        <ToggleButton value="done">Done</ToggleButton>
      </ToggleButtonGroup>

      <List>
        {filteredTodos.map(todo => (
          <ListItem
            key={todo.id}
            secondaryAction={
              <>
                <IconButton onClick={() => openEdit(todo)}>
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => remove(todo.id)}>
                  <DeleteIcon />
                </IconButton>
              </>
            }
          >
            <Checkbox checked={todo.done} onChange={() => toggle(todo.id)} />
            <Typography
              sx={{
                textDecoration: todo.done ? "line-through" : "none",
              }}
            >
              {todo.title}
            </Typography>
          </ListItem>
        ))}
      </List>

      <Dialog open={!!editing} onClose={() => setEditing(null)}>
        <DialogTitle>Редактировать</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            value={editValue}
            onChange={e => setEditValue(e.target.value)}
            onKeyDown={e => e.key === "Enter" && saveEdit()}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditing(null)}>Cancel</Button>
          <Button onClick={saveEdit} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
