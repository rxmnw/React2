 import React, { useState } from 'react'
import { useData } from './store/todo'
 
 const App = () => {
  const {data, deleteUser, addUser, editUser} = useData()
const [openAdd, setOpenAdd] = useState(false)  
const [openEdit, setOpenEdit] = useState(false)  
const [name, setName] = useState('')  
const [age, setAge] = useState('')  
const [id, setId] = useState(null)

   
    return ( 
     <div>
      <button onClick={() => setOpenAdd(true)}>ADD USER</button>
        {
        data.map ((el) => {
          return <div className='border rounded-xl p-2 w-[200px]' key={el.id}>
            <h1>{el.name}</h1>
            <h1>{el.age}</h1>
            <button className='border p-0.5 rounded-xl text-red-600' onClick={() => deleteUser(el.id)}>Delete</button>
            <button className='border p-0.5 rounded-xl text-green-600' onClick={() => {setOpenEdit(true),setName(el.name), setAge(el.age), setId(el.id)}}>Edit</button>
           </div>
        })
      }
 {openAdd && (
  <div className='border rounded-xl p-2 w-[200px]'>
    <form onSubmit={(e) => {e.preventDefault(), addUser({id: Date.now(), name : e.target.name.value, age : e.target.age.value}), (e.target.reset()), setOpenAdd(false)}} className='flex flex-col gap-[10px]' action="">
      <input className='border' placeholder='name' type="text" name="name" id="" />
      <input className='border' placeholder='age' type="text" name="age" id="" />
      <button type='submit'>Save</button>
    </form>
  </div>
 )}
 {openEdit && (
  <div className='border rounded-xl p-2 w-[200px]'>
    <form onSubmit={(e) => {e.preventDefault(), editUser({id, name, age}), setOpenEdit(false)}} className='flex flex-col gap-[10px]' action="">
      <input onChange={e => setName(e.target.value)} value={name} className='border' placeholder='name' type="text" name="name" id="" />
      <input onChange={e =>setAge( e.target.value)} value={age} className='border' placeholder='age' type="text" name="age" id="" />
      <button type='submit'>Save</button>
    </form>
  </div>
 )}
     
     </div>
   )
 }
 
 export default App