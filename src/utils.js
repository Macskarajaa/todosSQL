export const randNr=(min,max)=>{
    return Math.floor(Math.random()*(max-min+1))+min
}

import axios from 'axios'

const baseUrl="https://config-ruby.vercel.app/todos"//"http://localhost:8000/api/"//

//összes adat lekérése:
export const getTodos=async (setTodos)=>{
    const resp=await axios.get(baseUrl)
    setTodos(resp.data)
}
//todo törlése
export const deleteTodo=async (id)=>{
    await axios.delete(`${baseUrl}/${id}`)
}
//új hoizzáadása
export const addTodo=async (task)=>{
 await axios.post(baseUrl, {task})
}

export const setDone=async (id)=>{
 await axios.patch(`${baseUrl}/${id}`)
}