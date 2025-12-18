import React, { ChangeEvent, FormEvent, useState } from "react";

export interface TodoT {
  title: string;
  desc: string;
  id?: number;
}

const TodoForm = ({
  submitTodo,
}: {
  submitTodo: (submitTodo: TodoT) => void;
}) => {
  const [todo, setTodo] = useState<TodoT>({ title: "", desc: "" });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitTodo(todo);
    setTodo({ title: "", desc: "" });
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const name = event.target.name;
    // @ts-expect-error Type missmatch
    setTodo((prevTodos: TodoT[]) => {
      return { ...prevTodos, [name]: event.target.value };
    });
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="title">Title : </label>
        <input
          type="text"
          id="title"
          name="title"
          value={todo.title}
          placeholder="Write Yout Todo "
          onChange={handleChange}
          required
          autoFocus
        />
      </div>
      <div className="form-field">
        <label htmlFor="desc">Desc: </label>
        <input
          type="text"
          id="desc"
          name="desc"
          value={todo.desc}
          placeholder="Write Your Description "
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit">Add</button>
    </form>
  );
};

export default TodoForm;
