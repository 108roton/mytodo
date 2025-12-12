"use client";
import Todo from "@/app/components/Todo";
import { TodoT } from "./TodoForm";

const Todos = ({
  todos,
  deleteTodo,
}: {
  todos: TodoT[];
  deleteTodo: (id?: number) => void;
}) => {
  return (
    <section className="todos">
      {todos.map((todo) => (
        <Todo deleteTodo={deleteTodo} todo={todo} key={todo.id} />
      ))}
    </section>
  );
};

export default Todos;
