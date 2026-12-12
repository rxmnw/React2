 import React, { useState } from 'react'
import { useData } from './store/todo'
 
 const App = () => {
  const {data, deleteUser, addUser} = useData()
  const [openAdd, setOpenAdd] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [id, setId] = useState(null)

   
    return ( 
     <div>
      <button onClick={() => setOpenAdd(true)} className='border p-0.5 rounded-xl'>ADD USER</button>
       {
        data.map ((el) => {
          return <div className='border rounded-xl p-2 w-[200px]' key={el.id}>
            <h1>{el.name}</h1>
            <h1>{el.age}</h1>
            <button className='border p-0.5 rounded-xl text-red-600' onClick={() => deleteUser(el.id)}>Delete</button>
            <button  className='border p-0.5 rounded-xl text-blue-600' onClick={() => {setOpenEdit(true),setName(el.name), setAge(el.age), setId(el.id)}   }>Edit</button>
          </div>
        })
      }
{openAdd && (
  <div className='border w-[200px] p-2 rounded-2xl'>
    <form onSubmit={(e) => {e.preventDefault(), addUser({id : Date.now(), name: e.target.name.value, age : e.target.age.value}), (e.target.reset), setOpenAdd(false)}} className='flex flex-col gap-[10px]'  action="">
      <input placeholder='name' className='border' type="text" name="name" id="" />
      <input placeholder='age' className='border' type="text" name="age" id="" />
      <button type='submit'>Save</button>
    </form>
  </div>
)}
{openEdit && (
  <div className='border w-[200px] p-2 rounded-2xl'>
    <form  className='flex flex-col gap-[10px]'  action="">
      <input onChange={(e) => setName(e.target.value)} value={name} placeholder='name' className='border' type="text" name="name" id="" />
      <input onChange={(e) => setAge(e.target.value)} value={age} placeholder='age' className='border' type="text" name="age" id="" />
      <button type='submit'>Save</button>
    </form>
  </div>
)}

     
     </div>
   )
 }
 
 export default App