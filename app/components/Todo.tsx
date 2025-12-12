"use client";

import { TodoT } from "./TodoForm";

const Todo = ({
  todo,
  deleteTodo,
}: {
  todo: TodoT;
  deleteTodo: (id?: number) => void;
}) => {
  return (
    <article className="todo">
      <div>
        <h3>{todo.title}</h3>
        <p>{todo.desc}</p>
      </div>
      <div>
        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>
    </article>
  );
};

export default Todo;
