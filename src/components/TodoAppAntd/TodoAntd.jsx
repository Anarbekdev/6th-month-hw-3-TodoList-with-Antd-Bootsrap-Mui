import { useEffect, useMemo, useState } from "react";
import {
  Card,
  Space,
  Input,
  Button,
  List,
  Segmented,
  Typography,
  Modal,
  Tag,
  Checkbox,
} from "antd";
import { EditOutlined, PlusOutlined, DeleteOutlined } from "@ant-design/icons";
export const TodoAntd = () => {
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

  const [value, setValue] = useState("");
  const [filter, setFilter] = useState("all");

  const [editing, setEditing] = useState(null);
  const [editValue, setEditValue] = useState("");

  const addTodo = () => {
    if (!value.trim()) return;
    setTodos((t) => [
      { id: Date.now(), title: value.trim(), done: false },
      ...t,
    ]);
    setValue("");
  };
  useEffect(() => {
    localStorage.setItem("antd-todos", JSON.stringify(todos));
  }, [todos]);
  const toggle = (id) => {
    setTodos((t) => t.map((y) => (y.id === id ? { ...y, done: !y.done } : y)));
  };
  const remove = (id) => {
    setTodos((todos) => todos.filter((t) => t.id !== id));
  };
  const openEdit = (todo) => {
    setEditing(todo);
    setEditValue(todo.title);
  };
  const saveEdit = () => {
    if (!editing) return;
    setTodos((todo) =>
      todo.map((x) => (x.id === editing.id ? { ...x, title: editValue } : x))
    );
    setEditing(null);
  };
  const doneCount = todos.filter((t) => t.done).length;

  const filtered = useMemo(() => {
    if (filter == "active") return todos.filter((t) => !t.done);
    if (filter == "done") return todos.filter((t) => t.done);
    return todos;
  }, [todos, filter]);

  console.log(filtered);
  return (
    <Card
      title="Antd Todo App"
      style={{ maxWidth: 520, margin: "24px auto" }}
      extra={
        <Tag color="blue">
          {doneCount}/{todos.length}Done
        </Tag>
      }
    >
      <Space.Compact>
        <Input
          placeholder="Введите задачу"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onPressEnter={addTodo}
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={addTodo} />
      </Space.Compact>
      <div style={{ margin: "12px 0" }}>
        <Segmented
          options={[
            { label: "All", value: "all" },
            { label: "Active", value: "active" },
            { label: "Done", value: "done" },
          ]}
          value={filter}
          onChange={(filteredTodo) => setFilter(filteredTodo)}
        />
      </div>
      <List
        dataSource={filtered}
        locale={{ emptyText: "Список пуст" }}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button
                size="small"
                icon={<EditOutlined />}
                onClick={() => openEdit(item)}
              />,
              <Button
                size="small"
                danger
                icon={<DeleteOutlined />}
                onClick={() => remove(item.id)}
              />,
            ]}
          >
            <Checkbox checked={item.done} onChange={() => toggle(item.id)} />
            <Typography.Text delete={item.done} style={{ marginLeft: "10px" }}>
              {item.title}
            </Typography.Text>
          </List.Item>
        )}
      />

      <Modal
        title="Редактировать задачу"
        open={!!editing}
        onOk={saveEdit}
        onCancel={() => setEditing(null)}
        onText="Сохранить"
      >
        <Input
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onPressEnter={saveEdit}
        />
      </Modal>
    </Card>
  );
};
