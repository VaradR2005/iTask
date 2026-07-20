import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';


function App() {

  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])

  useEffect(()=>{
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos"))
      settodos(todos)
    }
  },[])

  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const handleEdit=(e, id)=>{
     let t = todos.filter(i=>i.id === id)
    settodo(t[0].todo)
    let newTodos = todos.filter(item=>{
      return item.id!== id
     });
     settodos(newTodos)
     saveToLS()
    
  }

  const handleDelete=(e, id)=>{
     let newTodos = todos.filter(item=>{
      return item.id!== id
     });
     settodos(newTodos)
     saveToLS()

  }

  const handleAdd=()=>{
    settodos([...todos, { id:uuidv4(), todo, isCompleted: false}])
    settodo("")
    saveToLS()

  }

  const handleChange= (e)=>{
    settodo(e.target.value)
  }

   const handleCheckbox=(e) => {
    console.log(e, e.target)
     let id = e.target.name;
     console.log(`The id is ${id}`)
     let index = todos.findIndex(item=>{
      return item.id === id;
     })
     let newTodos = [...todos];
     newTodos[index].isCompleted = !newTodos[index].isCompleted;
     settodos(newTodos)
     saveToLS()
    
  }
  
  return (
    <>
    <Navbar/>
    <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-screen">
      <div className="addTodo">
        <h2 className='text-lg font-bold'> Add a Todo</h2>
        <input onChange={handleChange} value={todo} type="text" className='w-1/2' />
        <button onClick={handleAdd} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-6'>Add</button>
      </div>
      <h2>Your Todos</h2>
      <div className="todos">
        {todos.length ===0 && <div> No Todos to display</div>}
        {todos.map(item=>{

      
        return <div key={item.id} className="todo flex w-3/4 my-3 justify-between">
          <input name={item.id} onChange={handleCheckbox} type="checkbox" value={item.isCompleted} id="" />
          <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
          <div className="buttons">
            <button onClick={(e)=>handleEdit(e,item.id)} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-1'>Edit</button>
            <button onClick={(e)=>{handleDelete(e, item.id)}} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-1'>Delete</button>
          </div>

        </div>
        })}

      </div>
    </div>
    </>
  );
}

export default App;