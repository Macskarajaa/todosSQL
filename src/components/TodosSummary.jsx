// TodoSummary.jsx
import React from "react";

export const TodosSummary = ({ todos }) => {
  const total = todos?.length;
  const pending = todos?.filter((todo) => !todo.done).length;

  return (
    <div style={{ marginBottom: "1rem", fontWeight: "bold" }}>
      {`Összesen: ${total}, elvégzetlen: ${pending}`}
    </div>
  );
};
