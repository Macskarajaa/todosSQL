import React from "react";
//import { todosData } from "../data";
import { useState } from "react";
import { Button, ListGroup, ListGroupItem, Spinner } from "reactstrap";
import { FaTrash } from "react-icons/fa";
import { IoCheckmarkDoneCircle } from "react-icons/io5";
import { NewTodo } from "./NewTodo";
import { TodosSummary } from "./TodosSummary";
import { useEffect } from "react";
import { addTodo, deleteTodo, getTodos, setDone } from "../utils";



export const Todo = ({Setisloggedin}) => {
  const [todos, setTodos] = useState(null);

console.log(todos);

useEffect(()=>{
  getTodos(setTodos)
},[])//az üres függőségi tömb azt jelzi hogy csak egyszer fut le a függvény amikor betöltődik az oldal

/*
  const handleDelete=(id)=>{
    console.log(id);
    setTodos(prev=>prev.filter(obj=>obj.id!=id))
   
  }
const handleAdd=(task)=>{
 const newTodo = {
      id: Date.now(),
      task,
      done: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

const handleDone = (id) => {
  setTodos((prev) =>
    prev.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    )
  );
  
};
*/
const handleDelete=async (id)=>{
  await deleteTodo(id)//az adatbázisban megtörténik a módosítás
  getTodos(setTodos)
}

const handleAdd= async (task)=>{
  await addTodo(task)//az adatbázisban megtörténik a módosítás
  getTodos(setTodos)
}
const handleDone = async (id) => {
  await setDone(id)
  getTodos(setTodos)

}




  return (
    <div>
      <NewTodo handleAdd={handleAdd} />
      <ListGroup>
        {!todos && <Spinner>
          Loading...
        </Spinner>}
        {todos && todos.map(obj=>
           <ListGroupItem key={obj.id} className="d-flex justify-content-between">
              <IoCheckmarkDoneCircle style={{color:obj.completed? "green":"gray",fontSize:"2rem"}} onClick={()=>handleDone(obj.id)}/>
              <div style={{textDecoration:obj.completed ? "line-through" : "none"}}>
                {obj.task}
              </div>
              <FaTrash style={{color:"red",fontSize:"2rem"}} onClick={()=>handleDelete(obj.id)}/>
            </ListGroupItem>
        )}
       
        
      </ListGroup>
      <TodosSummary todos={todos} />
      
         <Button onClick={()=>Setisloggedin(false)} style={{position:"fixed", top:"5px", right:"5px"}} color='primary'> Logout
            </Button>
    </div>
  );
};
