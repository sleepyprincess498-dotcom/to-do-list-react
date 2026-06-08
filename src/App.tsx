import { useState, useRef, useEffect, MouseEvent } from "react";

import { Header } from "./components/header";
import { TasksSection } from "./components/tasksSection";

export interface taskType {
  title: string;
  id: number;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<taskType[]>([]);

  const input = useRef<HTMLInputElement>(null);

  const handleInput = () => {
    if (input.current && input.current.value) {
      setTodos([
        ...todos,
        {
          title: input.current.value,
          id: Date.now(),
          completed: false,
        },
      ]);
      input.current.value = "";
    }
  };

  const handleClick = (e: MouseEvent, id: number) => {
    if (e.currentTarget.id === "buttonComplite") {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo,
        ),
      );
    } else if (e.currentTarget.id === "buttonDelete") {
      const newTodos = todos.filter((todo) => todo.id !== id);
      setTodos(newTodos);
    }
  };

  return (
    <main className="content">
      <Header ref={input} handler={handleInput} />
      <TasksSection tasks={todos} onClick={handleClick} completed={false} />
      <TasksSection tasks={todos} onClick={handleClick} completed={true} />
    </main>
  );
}

export default App;
