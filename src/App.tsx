
import React, { useState } from 'react'
import {
  useGetUsersQuery,
  useAddUsersMutation,
  useEditUsersMutation,
  useDeleteUsersMutation,
  useChangeStatusMutation,
  useAddImagesMutation,
  useDeleteImageMutation
} from './api'

const App = () => {

  const { data, isLoading, refetch } = useGetUsersQuery(null)

  const [addUsers, { isLoading: isAdding }] = useAddUsersMutation()
  const [editUsers, { isLoading: isEditing }] = useEditUsersMutation()
  const [deleteUsers] = useDeleteUsersMutation()
  const [changeStatus] = useChangeStatusMutation()
  const [addImages] = useAddImagesMutation()
  const [deleteImage] = useDeleteImageMutation()

  const [openAdd, setOpenAdd] = useState(false)
  const [editId, setEditId] = useState<number | null>(null)

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-3xl font-bold text-slate-800">
            Todo App
          </h1>

          <button
            onClick={() => setOpenAdd(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold shadow transition"
          >
            + Add Todo
          </button>

        </div>

        {/* ADD MODAL */}

        {openAdd && (

          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

            <div className="bg-white w-full max-w-lg p-6 rounded-2xl shadow-2xl">

              <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold text-slate-800">
                  Add New Todo
                </h2>

                <button
                  onClick={() => setOpenAdd(false)}
                  className="text-gray-500 hover:text-red-500 text-3xl"
                >
                  ×
                </button>

              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault()

                  const form = e.currentTarget
                  const formData = new FormData(form)

                  await addUsers(formData)

                  form.reset()
                  setOpenAdd(false)
                  refetch()
                }}
                className="flex flex-col gap-4"
              >

                <input
                  name="name"
                  placeholder="Todo name"
                  required
                  maxLength={100}
                  className="border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                />

                <textarea
                  name="description"
                  placeholder="Description"
                  required
                  maxLength={1000}
                  className="border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                />

                <select
                  name="priority"
                  defaultValue="medium"
                  className="border p-3 rounded-xl"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>

                <input
                  type="date"
                  name="dueDate"
                  className="border p-3 rounded-xl"
                />

                <input
                  type="number"
                  name="userId"
                  placeholder="User ID"
                  required
                  className="border p-3 rounded-xl"
                />

                <input
                  type="file"
                  name="images"
                  accept=".jpg,.jpeg,.png,.webp,.gif"
                  multiple
                  required
                  className="border p-3 rounded-xl"
                />

                <div className="flex gap-3 mt-2">

                  <button
                    type="button"
                    onClick={() => setOpenAdd(false)}
                    className="w-1/2 bg-gray-200 hover:bg-gray-300 p-3 rounded-xl"
                  >
                    Cancel
                  </button>

                  <button
                    disabled={isAdding}
                    className="w-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl disabled:opacity-50"
                  >
                    {isAdding ? 'Adding...' : 'Create Todo'}
                  </button>

                </div>

              </form>

            </div>

          </div>

        )}

        {/* TODO LIST */}

        {data?.data?.length === 0 && (

          <div className="bg-white rounded-2xl p-10 text-center shadow">
            <h2 className="text-xl font-semibold text-slate-600">
              No todos found
            </h2>
            <p className="text-gray-400 mt-2">
              Add your first task!
            </p>
          </div>

        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

          {data?.data?.map((el) => (

            <div
              key={el.id}
              className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-lg transition space-y-4"
            >

              {editId === el.id ? (

                /* EDIT FORM */

                <form
                  onSubmit={async (e) => {
                    e.preventDefault()

                    const form = e.currentTarget
                    const formData = new FormData(form)

                    await editUsers({
                      id: el.id,
                      data: {
                        name: String(formData.get('name')),
                        description: String(formData.get('description')),
                        priority: formData.get('priority') as 'low' | 'medium' | 'high',
                        dueDate: String(formData.get('dueDate') || ''),
                        userId: Number(formData.get('userId'))
                      }
                    })

                    setEditId(null)
                    refetch()
                  }}
                  className="flex flex-col gap-3"
                >

                  <h2 className="text-xl font-bold">
                    Edit Todo
                  </h2>

                  <input
                    name="name"
                    defaultValue={el.name}
                    required
                    className="border p-3 rounded-xl"
                  />

                  <textarea
                    name="description"
                    defaultValue={el.description}
                    required
                    className="border p-3 rounded-xl"
                  />

                  <select
                    name="priority"
                    defaultValue={el.priority}
                    className="border p-3 rounded-xl"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>

                  <input
                    name="dueDate"
                    type="date"
                    defaultValue={el.dueDate || ''}
                    className="border p-3 rounded-xl"
                  />

                  <input
                    name="userId"
                    type="number"
                    defaultValue={el.userId}
                    required
                    className="border p-3 rounded-xl"
                  />

                  <button
                    disabled={isEditing}
                    className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-xl"
                  >
                    {isEditing ? 'Saving...' : 'Save Changes'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditId(null)}
                    className="bg-gray-200 hover:bg-gray-300 p-3 rounded-xl"
                  >
                    Cancel
                  </button>

                </form>

              ) : (

                /* TODO INFORMATION */

                <>

                  <div className="flex justify-between items-start gap-2">

                    <h2 className="text-xl font-bold text-slate-800">
                      {el.name}
                    </h2>

                    <span
                      className={`text-xs px-3 py-1 rounded-full font-semibold ${
                        el.priority === 'high'
                          ? 'bg-red-100 text-red-600'
                          : el.priority === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {el.priority}
                    </span>

                  </div>

                  <p className="text-gray-500 text-sm">
                    {el.description}
                  </p>

                  <div className="text-sm text-gray-600 space-y-1">

                    <p>
                      Owner: {el.owner.name}
                    </p>

                    <p>
                      User ID: {el.userId}
                    </p>

                    <p>
                      Due date: {el.dueDate || 'No deadline'}
                    </p>

                  </div>

                  <div>

                    <span
                      className={`text-sm font-semibold ${
                        el.isCompleted
                          ? 'text-green-600'
                          : 'text-orange-500'
                      }`}
                    >
                      {el.isCompleted ? '✓ Completed' : '○ Active'}
                    </span>

                  </div>

                  {/* ACTIONS */}

                  <div className="flex flex-wrap gap-2">

                    <button
                      onClick={async () => {
                        await changeStatus(el.id)
                        refetch()
                      }}
                      className="bg-purple-100 hover:bg-purple-200 text-purple-700 px-3 py-2 rounded-lg text-sm"
                    >
                      Change Status
                    </button>

                    <button
                      onClick={() => setEditId(el.id)}
                      className="bg-green-100 hover:bg-green-200 text-green-700 px-3 py-2 rounded-lg text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={async () => {
                        await deleteUsers(el.id)
                        refetch()
                      }}
                      className="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded-lg text-sm"
                    >
                      Delete
                    </button>

                  </div>

                  {/* IMAGES */}

                  {el.images.length > 0 && (

                    <div className="grid grid-cols-3 gap-2">

                      {el.images.map((img) => (

                        <div key={img.id}>

                          <img
                            src={img.url}
                            alt="Todo"
                            className="w-full h-20 object-cover rounded-lg"
                          />

                          <button
                            onClick={async () => {
                              await deleteImage(img.id)
                              refetch()
                            }}
                            className="text-red-500 text-xs mt-1 hover:underline"
                          >
                            Delete image
                          </button>

                        </div>

                      ))}

                    </div>

                  )}

                  {/* ADD IMAGES */}

                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()

                      const form = e.currentTarget
                      const formData = new FormData(form)

                      await addImages({
                        id: el.id,
                        data: formData
                      })

                      form.reset()
                      refetch()
                    }}
                    className="border-t pt-3 flex flex-col gap-2"
                  >

                    <label className="text-sm font-semibold text-gray-600">
                      Add images
                    </label>

                    <input
                      type="file"
                      name="images"
                      accept=".jpg,.jpeg,.png,.webp,.gif"
                      multiple
                      required
                      className="text-sm"
                    />

                    <button className="bg-blue-100 hover:bg-blue-200 text-blue-700 p-2 rounded-lg text-sm">
                      Upload Images
                    </button>

                  </form>

                </>

              )}

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default App
