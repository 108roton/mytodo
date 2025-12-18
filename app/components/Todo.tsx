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
        <p>{todo.title}</p>
        <p>{todo.desc}</p>
      </div>
      <div>
        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>
    </article>
  );
};

export default Todo;
