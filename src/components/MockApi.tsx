
import React, { useEffect, useState } from 'react'
import { useData } from '../store/store'

const MockApi = () => {
    const { dataList, getData, deletEUser, adUser, EditUser } = useData()

    const [open, setOpen] = useState(false)
    const [edit, setEdit] = useState(null)

    useEffect(() => {
        getData()
    }, [])

     const handleAdd = async (e) => {
        e.preventDefault()

        await adUser({
            name: e.target.name.value,
            age: Number(e.target.age.value)
        })

        e.target.reset()
        setOpen(false)
    }

     const handleEdit = async (e) => {
        e.preventDefault()

        await EditUser({
            id: edit.id,
            name: e.target.name.value,
            age: Number(e.target.age.value)
        })

        setEdit(null)
    }

    return (
        <div className='p-10 flex flex-col gap-5'>

            <button
                className='bg-green-500 text-white p-2 rounded-xl'
                onClick={() => setOpen(true)}
            >
                Add User
            </button>

            {
                dataList.map((el) => (
                    <div key={el.id} className='flex gap-5 items-center border p-3'>

                        <h1>{el.name}</h1>
                        <h1>{el.age}</h1>

                        <button
                            className='bg-red-500 text-white p-2 rounded'
                            onClick={() => deletEUser(el.id)}
                        >
                            Delete
                        </button>

                        <button
                            className='bg-blue-500 text-white p-2 rounded'
                            onClick={() => setEdit(el)}
                        >
                            Edit
                        </button>

                    </div>
                ))
            }

             {
                open && (
                    <div className='fixed inset-0 bg-black/50 flex items-center justify-center'>
                        <form
                            onSubmit={handleAdd}
                            className='bg-white p-6 rounded-xl flex flex-col gap-3'
                        >
                            <input
                                className='border p-2 rounded'
                                placeholder='Name'
                                name='name'
                                required
                            />

                            <input
                                className='border p-2 rounded'
                                placeholder='Age'
                                name='age'
                                type='number'
                                required
                            />

                            <button className='bg-green-500 text-white p-2 rounded'>
                                Add
                            </button>

                            <button
                                type='button'
                                onClick={() => setOpen(false)}
                            >
                                Close
                            </button>
                        </form>
                    </div>
                )
            }

             {
                edit && (
                    <div className='fixed inset-0 bg-black/50 flex items-center justify-center'>
                        <form
                            key={edit.id}
                            onSubmit={handleEdit}
                            className='bg-white p-6 rounded-xl flex flex-col gap-3'
                        >
                            <input
                                className='border p-2 rounded'
                                name='name'
                                defaultValue={edit.name}
                                required
                            />

                            <input
                                className='border p-2 rounded'
                                name='age'
                                type='number'
                                defaultValue={edit.age}
                                required
                            />

                            <button className='bg-blue-500 text-white p-2 rounded'>
                                Save
                            </button>

                            <button
                                type='button'
                                onClick={() => setEdit(null)}
                            >
                                Close
                            </button>
                        </form>
                    </div>
                )
            }

        </div>
    )

}

export default MockApi
