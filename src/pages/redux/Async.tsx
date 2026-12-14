
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import {
  getData,
  addUserAsync,
  editUserAsync,
  deleteUserAsync,
  type User
} from '../../store/redux'

import type { RootState, AppDispatch } from '../../store/redux.store'

const Async = () => {
  const dispatch = useDispatch<AppDispatch>()

  const data = useSelector((state: RootState) => state.users.asyncData)
  const loading = useSelector((state: RootState) => state.users.loading)
  const error = useSelector((state: RootState) => state.users.error)

  const [open, setOpen] = useState(false)
  const [isEdit, setIsEdit] = useState(false)

  const [id, setId] = useState(0)
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [status, setStatus] = useState('true')

  useEffect(() => {
    dispatch(getData())
  }, [dispatch])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const user = {
      name,
      age: Number(age),
      status: status === 'true'
    }

    if (isEdit) {
      await dispatch(editUserAsync({ id, ...user }))
    } else {
      await dispatch(addUserAsync(user))
    }

    setOpen(false)
    setName('')
    setAge('')
    setStatus('true')
    setIsEdit(false)
  }

  const handleEdit = (data: User) => {
    setId(data.id)
    setName(data.name)
    setAge(String(data.age))
    setStatus(String(data.status ?? true))
    setIsEdit(true)
    setOpen(true)
  }

  const handleAdd = () => {
    setName('')
    setAge('')
    setStatus('true')
    setIsEdit(false)
    setOpen(true)
  }

  return (
    <div className="min-h-screen bg-slate-950 p-10 text-white">

      <h1 className="mb-6 text-2xl font-bold text-teal-400">
        Redux Async CRUD
      </h1>

      <button
        onClick={handleAdd}
        className="mb-5 rounded-lg bg-teal-600 px-5 py-3 hover:bg-teal-700"
      >
        Add User
      </button>

      {loading && (
        <p className="mb-4 text-teal-400">Loading...</p>
      )}

      {error && (
        <p className="mb-4 text-red-500">{error}</p>
      )}

      <div className="flex flex-col gap-4">
        {data.map((e) => (
          <div
            key={e.id}
            className="flex items-center justify-between rounded-xl border border-teal-900 bg-slate-900 p-5 shadow-lg"
          >
            <div className="space-y-1">
              <p className="font-semibold text-teal-300">
                {e.name}
              </p>

              <p className="text-slate-300">
                Age: {e.age}
              </p>

              <p className="text-slate-300">
                Status: {e.status ? 'Active' : 'Inactive'}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(e)}
                className="rounded-lg bg-amber-500 px-3 py-2 hover:bg-amber-600"
              >
                Edit
              </button>

              <button
                onClick={() => dispatch(deleteUserAsync(e.id))}
                className="rounded-lg bg-red-600 px-3 py-2 hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-4 rounded-2xl border border-teal-900 bg-slate-900 p-6 shadow-2xl"
          >
            <h2 className="text-xl font-bold text-teal-400">
              {isEdit ? 'Edit User' : 'Add User'}
            </h2>

            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white outline-none focus:border-teal-500"
              required
            />

            <input
              type="number"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white outline-none focus:border-teal-500"
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white outline-none focus:border-teal-500"
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-slate-600 px-4 py-2 hover:bg-slate-700"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-teal-600 px-4 py-2 hover:bg-teal-700 disabled:opacity-50"
              >
                {isEdit ? 'Save' : 'Add'}
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  )
}

export default Async
