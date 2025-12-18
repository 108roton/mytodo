"use client";
// import styles from "./page.module.css";
import Todos from "@/app/components/Todos";
import { useEffect, useState } from "react";
import TodoForm, { TodoT } from "@/app/components/TodoForm";

export default function Home() {
  const [todos, setTodos] = useState<TodoT[]>([]);

  const deleteTodo = (id?: number) => {
    const filterUser = todos.filter((todo) => todo.id !== id);
    setTodos(filterUser);
  };

  const submitTodo = (todo: TodoT) => {
    // @ts-expect-error error will be fixed
    setTodos((prevTodos) => {
      return [...prevTodos, { id: new Date().getTime().toString(), ...todo }];
    });
  };

  useEffect(() => {
    // Save the current 'todos' state to localStorage
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]); // Dependency array: [todos] -> Runs after every 'todos' state update

  return (
    <div className="container">
      <h2>Todo-App-List</h2>
      <TodoForm submitTodo={submitTodo} />
      <Todos deleteTodo={deleteTodo} todos={todos} />
    </div>
  );
}
