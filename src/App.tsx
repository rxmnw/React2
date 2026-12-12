 import { useState } from 'react'
import { useAtom } from 'jotai'
import { useDispatch, useSelector } from 'react-redux'

import { useZustand } from './store/zustand'
import { usersAtom } from './store/jotai'

import {
    addUser,
    editUser,
    deleteUser
} from './store/redux'

import type { RootState, AppDispatch } from './store/store.redux'

const App = () => {

    // ZUSTAND
    const usersZ = useZustand((state) => state.users)
    const addZ = useZustand((state) => state.addUser)
    const editZ = useZustand((state) => state.editUser)
    const deleteZ = useZustand((state) => state.deleteUser)

    // REDUX
    const usersR = useSelector((state: RootState) => state.users.users)
    const dispatch = useDispatch<AppDispatch>()

    // JOTAI
    const [usersJ, setUsersJ] = useAtom(usersAtom)

    // STATES
    const [name, setName] = useState('')
    const [age, setAge] = useState('')
    const [city, setCity] = useState('')

    const [openAdd, setOpenAdd] = useState(false)
    const [openEdit, setOpenEdit] = useState(false)
    const [editId, setEditId] = useState(null)

    // ADD
    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault()

        if (!name.trim() || !age.trim() || !city.trim()) return

        const id = Math.max(0, ...usersZ.map((el) => el.id)) + 1

        addZ({ id, name })

        dispatch(addUser({
            id,
            age: Number(age)
        }))

        setUsersJ((prev) => [
            ...prev,
            { id, city }
        ])

        setName('')
        setAge('')
        setCity('')
        setOpenAdd(false)
    }

    // EDIT
    const handleEdit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!name.trim() || !age.trim() || !city.trim() || editId === null) return

        editZ({ id: editId, name })

        dispatch(editUser({
            id: editId,
            age: Number(age)
        }))

        setUsersJ((prev) => prev.map((el) =>
            el.id === editId ? { id: editId, city } : el
        ))

        setName('')
        setAge('')
        setCity('')
        setEditId(null)
        setOpenEdit(false)
    }

    // DELETE
    const handleDelete = (id: number) => {
        deleteZ(id)
        dispatch(deleteUser(id))
        setUsersJ((prev) => prev.filter((el) => el.id !== id))
    }

    // OPEN EDIT MODAL
    const openEditModal = (id: number) => {

        const userZ = usersZ.find((el) => el.id === id)
        const userR = usersR.find((el) => el.id === id)
        const userJ = usersJ.find((el) => el.id === id)

        if (!userZ || !userR || !userJ) return

        setName(userZ.name)
        setAge(String(userR.age))
        setCity(userJ.city)

        setEditId(id)
        setOpenEdit(true)
    }

    return (
        <div className="p-8 flex flex-col gap-6">

            <h1 className="text-3xl font-bold">
                Three Libraries CRUD
            </h1>

            <button
                onClick={() => setOpenAdd(true)}
                className="bg-blue-600 text-white p-3 rounded-xl w-fit"
            >
                ADD USER
            </button>

            {/* ADD MODAL */}
            {openAdd && (
                <div className="border rounded-xl p-5 flex flex-col gap-4 max-w-md">

                    <h2 className="text-xl font-bold">ADD USER</h2>

                    <form onSubmit={handleAdd} className="flex flex-col gap-3">

                        <input
                            className="border p-2 rounded"
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <input
                            className="border p-2 rounded"
                            placeholder="Age"
                            type="number"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                        />

                        <input
                            className="border p-2 rounded"
                            placeholder="City"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />

                        <button className="bg-green-600 text-white p-2 rounded">
                            ADD
                        </button>

                        <button
                            type="button"
                            onClick={() => setOpenAdd(false)}
                            className="bg-gray-500 text-white p-2 rounded"
                        >
                            CANCEL
                        </button>

                    </form>
                </div>
            )}

            {/* EDIT MODAL */}
            {openEdit && (
                <div className="border rounded-xl p-5 flex flex-col gap-4 max-w-md">

                    <h2 className="text-xl font-bold">EDIT USER</h2>

                    <form onSubmit={handleEdit} className="flex flex-col gap-3">

                        <input
                            className="border p-2 rounded"
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <input
                            className="border p-2 rounded"
                            placeholder="Age"
                            type="number"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                        />

                        <input
                            className="border p-2 rounded"
                            placeholder="City"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />

                        <button className="bg-yellow-500 text-white p-2 rounded">
                            SAVE
                        </button>

                        <button
                            type="button"
                            onClick={() => setOpenEdit(false)}
                            className="bg-gray-500 text-white p-2 rounded"
                        >
                            CANCEL
                        </button>

                    </form>
                </div>
            )}

            {/* USERS */}
            <div className="grid gap-4">

                {usersZ.map((el) => {

                    const userR = usersR.find((u) => u.id === el.id)
                    const userJ = usersJ.find((u) => u.id === el.id)

                    if (!userR || !userJ) return null

                    return (
                        <div
                            key={el.id}
                            className="border rounded-xl p-4 flex justify-between items-center"
                        >

                            <div>
                                <h2 className="font-bold text-lg">
                                    {el.name}
                                </h2>

                                <p>Age: {userR.age}</p>
                                <p>City: {userJ.city}</p>
                                <p>ID: {el.id}</p>
                            </div>

                            <div className="flex gap-2">

                                <button
                                    onClick={() => openEditModal(el.id)}
                                    className="bg-yellow-500 text-white px-3 py-2 rounded"
                                >
                                    EDIT
                                </button>

                                <button
                                    onClick={() => handleDelete(el.id)}
                                    className="bg-red-600 text-white px-3 py-2 rounded"
                                >
                                    DELETE
                                </button>

                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default App
 