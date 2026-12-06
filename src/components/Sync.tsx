import React, { useState } from 'react'
import { useData } from '../store/store'

const Sync = () => {
    const {data, deleteUser, addUser, editUser} = useData()
     
 
    const[open, setOpen] = useState(false)
    const [edit, setEdit] = useState(null)

  return (
    <div className='flex justify-center pt-[50px] gap-[20px]'>
        <button className='absolute left-[1px] top-[20px] border p-2   items-center justify-center' onClick={() =>setOpen(true)}>ADD USER </button>
        {
            data.map((el) => {
                return <div key={el.id} className='border p-[7px] rounded-xl flex flex-col gap-[10px] w-[200px]'>
                    <h1>Name: {el.name}</h1>
                    <h1>Age: {el.age}</h1>
                   <div className='flex gap-[10px]'>
                     <button className='border w-[70px] rounded-xl p-0.5 border-red-700 font-medium text-red-700' onClick={() => deleteUser(el.id)}>Delete</button>
               <button className='border w-[70px] rounded-xl p-0.5 border-blue-700 font-medium text-blue-700' onClick={() => { setEdit(el)  , setOpen(true)}}> Edit</button>
               </div> 
               </div>
            })
        }
        {open ? (
            
             <div className='fixed inset-0 bg-black/50 flex items-center justify-center'>
        <div className='bg-white p-6 rounded-xl flex flex-col gap-3'>
 <form className='flex flex-col gap-[20px]' onSubmit={(e) => {e.preventDefault(),addUser({id : Date.now(), name : e.target.name.value, age : e.target.age.value}), e.target.reset(), setOpen(false)}} action="">
    <input required className='border h-[30px] rounded-xl p-1'   placeholder='name' type="text" name="name" id="" />
         <input required className='border h-[30px] rounded-xl p-1'   placeholder='age' type="number" name="age" id="" />
    <button type='submit'>Add User</button> 
    </form>      
      </div>
    </div>

           
        ):null}
        {edit && (
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center'>
        <div className='bg-white p-6 rounded-xl'>

            <form onSubmit={(e) => {
                e.preventDefault()

                editUser({
                    id: edit.id,
                    name: e.target.name.value,
                    age: Number(e.target.age.value)
                })

                setEdit(null)
                setOpen(false)
            }}>

                <input
                    className='border p-1'
                    name='name'
                    defaultValue={edit.name}
                />

                <input
                    className='border p-1'
                    name='age'
                    type='number'
                    defaultValue={edit.age}
                />

                <button type='submit'>
                    Save
                </button>

            </form>

            <button onClick={() => {
                setEdit(null)
                setOpen(false)
            }}>
                Close
            </button>

        </div>
    </div>
)}
        
    </div>
  )
}

export default Sync
 