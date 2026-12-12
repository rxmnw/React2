 import { useAtom } from 'jotai'
import React, { useState } from 'react'
// import { dataAtom } from './store/jotai'
import { useData } from './store/zustand'
// import { useSelector } from 'react-redux'
 
const App = () => {
// const [data1, setData] = useAtom(dataAtom)
const {data, deleteUser, addUser, editUser} = useData()
// const daЁta3 = useSelector(state => state.todo.value)

const [openAdd, setOpenAdd] = useState(false)
const [openEdit, setOpenEdit] = useState(false)
const [id,setId] = useState(null)
const [name, setName] = useState('')
const [age, setAge] = useState('')


  return (
     <div className='flex gap-[20px] justify-center'>
      <button className='border h-[35px] p-1 absolute left-[10px] top-[20px]' onClick={() => setOpenAdd(true)}>ADD USER</button>
  {
    data.map(el => {
      return <div className='border p-2 w-[200px] flex flex-col gap-[10px]  rounded-xl' >
        <h1><span className='font-medium'>Name: </span>{el.name}</h1>
        <h1><span className='font-medium'>Age: </span>{el.age}</h1>
<div className='flex gap-[10px]'>
           <button onClick={() => deleteUser(el.id)} className='border w-[60px] text-red-700 p-0.5 rounded-xl'>Delete</button>
         <button onClick={() => {setOpenEdit(true), setAge(el.age), setName(el.name), setId(el.id)}} className='border w-[60px] text-green-700 p-0.5 rounded-xl'>Edit</button>
</div>
</div>
    })
  }
  {openAdd &&(
    <div className='border absolute bg-[white] flex top-[35%] justify-center items-center rounded-xl w-[200px] p-2'>
      <form onSubmit={(e) => {e.preventDefault(), addUser({id : Date.now(), name : e.target.name.value, age: e.target.age.value}),(e.target.reset()), setOpenAdd(false)}} className='flex flex-col gap-[10px]' action="">
        <input required className='border rounded-xl p-0.5' placeholder='name' type="text" name="name" id="" />
        <input required className='border rounded-xl p-0.5' placeholder='age' type="number" name="age" id="" />
        <button className='border rounded-xl text-green-700' type='submit'>Save</button>
      </form>
    </div>
  )}
  {openEdit && (
    <div className='border absolute bg-[white] flex top-[35%] justify-center items-center rounded-xl w-[200px] p-2'>
      <form onSubmit={(e) => {e.preventDefault(), editUser({id, name, age}), setOpenEdit(false)} } className='flex flex-col gap-[10px]' action="">
        <input onChange={(e) => setName(e.target.value)} value={name} required className='border rounded-xl p-0.5' placeholder='name' type="text" name="name" id="" />
        <input onChange={(e) => setAge(e.target.value)} value={age} required className='border rounded-xl p-0.5' placeholder='age' type="number" name="age" id="" />
        <button className='border rounded-xl text-green-700' type='submit'>Save</button>
      </form>
    </div>
  )}
     </div>
   )
 }

 

 export default App