import { useMemo, useState,useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import { InputGroup, Button, Card, ToggleButtonGroup, ToggleButton, Form, ListGroup, Modal,} from "react-bootstrap";

export const TodoBootstrap = () => {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("antd-todos");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Ошибка при парсинге todos из localStorage", e);
      localStorage.removeItem("antd-todos");
      return [];
    }
  });
  const [formValue, setFormValue] = useState("");

  const [editingTodo, setEditingTodo] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [filter, setFilter] = useState("all");


  useEffect(() => {
    localStorage.setItem("antd-todos", JSON.stringify(todos));
  }, [todos]);
  // Фильтрация
  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.done);
    if (filter === "done") return todos.filter((t) => t.done);
    return todos;
  }, [todos, filter]);

  // Добавление
  const addTodo = () => {
    if (!formValue.trim()) return;
    setTodos((prev) => [
      { id: Date.now(), title: formValue.trim(), done: false },
      ...prev,
    ]);
    setFormValue("");
  };

  // Переключение done
  const toggle = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  // Удаление
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Открытие модалки
  const openModal = (todo) => {
    setEditingTodo(todo);
    setEditValue(todo.title);
  };

  // Закрытие модалки
  const cancelModal = () => {
    setEditingTodo(null);
    setEditValue("");
  };

  // Сохранение изменений
  const saveEdit = () => {
    if (!editingTodo) return;
    setTodos((prev) =>
      prev.map((t) =>
        t.id === editingTodo.id ? { ...t, title: editValue } : t
      )
    );
    cancelModal();
  };

  return (
    <Card style={{ maxWidth: 800, margin: "20px auto"}}>
      <Card.Header>
        <div className="d-flex align-items-center justify-content-between ">
        <span>Bootstrap Todo App</span>
        <span className="badge rounded-pill bg-primary ms-2">
          {todos.filter((t) => t.done).length}/{todos.length} Done
        </span>
        </div>

        <InputGroup className="mt-2">
          <Form.Control
            placeholder="Введите задачу"
            value={formValue}
            onChange={(e) => setFormValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo();
            }}
          />
          <Button onClick={addTodo}>+</Button>
        </InputGroup>
      </Card.Header>

      <ToggleButtonGroup
        type="radio"
        name="filters"
        value={filter}
        onChange={(val) => setFilter(val)}
        className="m-3"
      >
        <ToggleButton id="tbg-all" value="all" variant="outline-secondary">
          All
        </ToggleButton>
        <ToggleButton
          id="tbg-active"
          value="active"
          variant="outline-secondary"
        >
          Active
        </ToggleButton>
        <ToggleButton id="tbg-done" value="done" variant="outline-secondary">
          Done
        </ToggleButton>
      </ToggleButtonGroup>

      <ListGroup className="mb-3" style={{padding: "10px", gap: "10px"}}> 
        {filteredTodos.map((todo) => (
          <ListGroup.Item
            key={todo.id}
            className="d-flex justify-content-between align-items-center"
          >
            <div className="d-flex align-items-center gap-2">
              <Form.Check
                type="checkbox"
                checked={todo.done}
                onChange={() => toggle(todo.id)}
              />
              <span
                className={todo.done ? "text-decoration-line-through" : ""}
              >
                {todo.title}
              </span>
            </div>
            <div className="d-flex gap-1">
              <Button
                size="sm"
                variant="outline-primary"
                onClick={() => openModal(todo)}
              >
                ✏️
              </Button>
              <Button
                size="sm"
                variant="outline-danger"
                onClick={() => deleteTodo(todo.id)}
              >
                🗑️
              </Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>

      <Modal show={!!editingTodo} onHide={cancelModal}>
        <Modal.Header closeButton>
          <Modal.Title>Редактировать задачу</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
            }}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={cancelModal}>
            Close
          </Button>
          <Button variant="primary" onClick={saveEdit}>
            Save changes
          </Button>
        </Modal.Footer>
      </Modal>
    </Card>
  );
};
