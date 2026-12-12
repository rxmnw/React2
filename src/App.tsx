import React, { useState } from 'react'
import { useData } from './store/users'

const App = () => {
  const {data,deleteData, addUser, editUser} = useData()
const [openAdd, setOpenAdd] = useState(false)
const [openEdit, setOpenEdit] = useState(false)
const [name, setName] = useState('')
const [age, setAge] = useState('')
const [id, setId] = useState(null)

  return (
    <div>
      <button className='border ' onClick={() => setOpenAdd(true)}>AddUser+</button>
      {
        data.map (el => {
          return <div className='border w-[200px] rounded-xl p-2'>
            <h1><span className='font-medium'>Name: </span>{el.name}</h1>
            <h1><span className='font-medium'>Age: </span>{el.age}</h1>
         <div className='flex gap-[10px]'>
             <button className='border text-red-700 p-0.5 rounded-xl' onClick={() => deleteData(el.id)}>Delete</button>
            <button className='border text-green-700 p-0.5 rounded-xl' onClick={( ) => {setOpenEdit(true), setName(el.name), setAge(el.age), setId(el.id)}}>Edit</button>
          </div>
           </div>
        })
      }
      {openAdd && (
        <div className='border rounded-xl w-[200px]'>
          <form onSubmit={(e) => {e.preventDefault(),
             addUser({id : Date.now(), name : e.target.name.value, age : e.target.age.value});
             (e.target.reset()),
              setOpenAdd(false)}} 
               className='flex flex-col p-2 gap-[10px] ' action="">
            <input required placeholder='name' className='border p-0.5' type="text" name='name'/>
            <input onChange={(e) => setAge(e.target.value)} required placeholder='age' className='border p-0.5'   type="text" name='age'/>
            <button type='submit'>Save</button>
          </form>
        </div>
      )}
      {/* {openEdit && (
        <div className='border rounded-xl w-[200px]'>
          <form onSubmit={(e) => {e.preventDefault(), editUser({id, name, age}), setOpenEdit(false)}} className='flex flex-col p-2 gap-[10px] ' action="">
            <input onChange={(e) => setName(e.target.value)}  placeholder='name' className='border p-0.5' value={name} type="text" name="" id="" />
            <input onChange={(e) => setAge(e.target.value)}   placeholder='age' className='border p-0.5' value={age} type="text" name="" id="" />
            <button type='submit'>Save</button>
          </form>
        </div>
      )} */}
    </div>
  )
}

export default App