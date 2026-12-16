
import React, { useEffect, useRef, useState } from 'react'

import {
  useGetFullTodoInfiniteQuery,
  useAddTodoMutation,
  useEditTodoMutation,
  useDeleteTodoMutation,
  useChangeStatusMutation
} from './store/toDos'

import type { IData, IAdd } from './types/todoTypes'

const App = () => {

  // INFINITE QUERY
  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage
  } = useGetFullTodoInfiniteQuery(undefined)

  // MUTATIONS
  const [addTodo] = useAddTodoMutation()
  const [editTodo] = useEditTodoMutation()
  const [deleteTodo] = useDeleteTodoMutation()
  const [changeStatus] = useChangeStatusMutation()

  // STATES
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<IData | null>(null)

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [userId, setUserId] = useState('1')
  const [dueDate, setDueDate] = useState('')

  const [saving, setSaving] = useState(false)

  // INFINITE SCROLL REF
  const bottomRef = useRef<HTMLDivElement>(null)

  // OBSERVER
  useEffect(() => {
    const element = bottomRef.current

    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          hasNextPage &&
          !isFetchingNextPage
        ) {
          fetchNextPage()
        }
      },
      {
        threshold: 0,
        rootMargin: '200px'
      }
    )

    observer.observe(element)

    return () => observer.disconnect()

  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  // OPEN ADD MODAL
  const handleOpenAdd = () => {
    setEditing(null)
    setName('')
    setDescription('')
    setUserId('1')
    setDueDate('')
    setOpen(true)
  }

  // OPEN EDIT MODAL
  const handleOpenEdit = (el: IData) => {
    setEditing(el)
    setName(el.name)
    setDescription(el.description)
    setUserId(String(el.userId))
    setDueDate(el.dueDate?.slice(0, 10) || '')
    setOpen(true)
  }

  // CLOSE MODAL
  const handleClose = () => {
    setOpen(false)
    setEditing(null)
    setName('')
    setDescription('')
    setUserId('1')
    setDueDate('')
  }

  // ADD / EDIT
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const newData: IAdd = {
      name,
      description,
      userId: Number(userId),
      ...(dueDate && { dueDate })
    }

    try {
      setSaving(true)

      if (editing) {
        await editTodo({
          id: editing.id,
          data: newData
        }).unwrap()
      } else {
        await addTodo(newData).unwrap()
      }

      handleClose()

    } catch (error) {
      console.error(error)
      alert('Something went wrong!')
    } finally {
      setSaving(false)
    }
  }

  // DELETE
  const handleDelete = async (id: number) => {
    try {
      await deleteTodo(id).unwrap()
    } catch (error) {
      console.error(error)
    }
  }

  // CHANGE STATUS
  const handleStatus = async (id: number) => {
    try {
      await changeStatus(id).unwrap()
    } catch (error) {
      console.error(error)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-2xl font-bold">Loading Todos...</h1>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 p-5">

      <div className="max-w-5xl mx-auto">

        {/* HEADER */}

        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Todo Manager
            </h1>

            <p className="text-slate-500 mt-1">
              Manage your tasks easily
            </p>
          </div>

          <button
            onClick={handleOpenAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold shadow"
          >
            + Add Todo
          </button>

        </div>

        {/* TODO LIST */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {data?.pages.map((page) =>
            page.data.map((el) => (

              <div
                key={el.id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition"
              >

                <div className="flex justify-between items-start gap-3">

                  <div className="min-w-0">

                    <h2 className="text-xl font-bold text-slate-800 break-words">
                      {el.name}
                    </h2>

                    <p className="text-slate-500 mt-2 break-words">
                      {el.description}
                    </p>

                  </div>

                  <span
                    className={`text-xs px-3 py-1 rounded-full whitespace-nowrap ${
                      el.isCompleted
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {el.isCompleted ? 'Completed' : 'Active'}
                  </span>

                </div>

                <div className="text-sm text-slate-500 mt-4">
                  <p>ID: {el.id}</p>
                  <p>User ID: {el.userId}</p>
                  <p>Owner: {el.owner?.name}</p>
                </div>

                {/* ACTIONS */}

                <div className="flex flex-wrap gap-2 mt-5">

                  <button
                    onClick={() => handleOpenEdit(el)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(el.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => handleStatus(el.id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                  >
                    Toggle Status
                  </button>

                </div>

              </div>

            ))
          )}

        </div>

        {/* INFINITE SCROLL */}

        <div
          ref={bottomRef}
          className="h-24 flex justify-center items-center"
        >

          {isFetchingNextPage && (
            <p className="text-blue-600 font-semibold">
              Loading more todos...
            </p>
          )}

          {!hasNextPage && (
            <p className="text-slate-500">
              No more todos
            </p>
          )}

        </div>

      </div>

      {/* ADD / EDIT MODAL */}

      {open && (

        <div
          onClick={handleClose}
          className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50"
        >

          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl"
          >

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold text-slate-800">
                {editing ? 'Edit Todo' : 'Add New Todo'}
              </h2>

              <button
                onClick={handleClose}
                className="text-2xl text-slate-400 hover:text-red-500"
              >
                ×
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >

              <div>
                <label className="block mb-1 font-medium">
                  Todo Name
                </label>

                <input
                  type="text"
                  placeholder="Enter todo name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Description
                </label>

                <textarea
                  placeholder="Enter description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  required
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  User ID
                </label>

                <input
                  type="number"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Due Date
                </label>

                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-3 mt-3">

                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full bg-slate-200 hover:bg-slate-300 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-3 rounded-lg font-semibold"
                >
                  {saving
                    ? 'Saving...'
                    : editing
                      ? 'Save Changes'
                      : 'Add Todo'}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  )
}

export default App
