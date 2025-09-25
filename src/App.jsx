import { useState } from 'react'
import './App.css'
import{Todo} from "./components/Todo"
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
const [isloggedin, Setisloggedin]=useState(true)
  return (
    <>
      {isloggedin && <Todo/>}  
    </>
  )
}

export default App
