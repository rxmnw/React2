
import React, { useEffect, useRef, useState } from 'react'
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient
} from '@tanstack/react-query'

import {
  getData,
  addTodo,
  getTodoById,
  editTodo,
  deleteTodo,
  changeStatus,
  addImages,
  deleteImage,
  type Todo,
  type Priority
} from './todo'

const App = () => {
  const queryClient = useQueryClient()

  const [openAdd, setOpenAdd] = useState(false)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const observerRef = useRef<HTMLDivElement>(null)

   const {
    data,
    isPending,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useInfiniteQuery({
    queryKey: ['todos'],

    queryFn: ({ pageParam }) =>
      getData({
        page: pageParam,
        pageSize: 10
      }),

    initialPageParam: 1,

    getNextPageParam: (lastPage) => {
      return lastPage.page < lastPage.totalPages
        ? lastPage.page + 1
        : undefined
    }
  })

  const todos = data?.pages.flatMap((page) => page.data) ?? []

   useEffect(() => {
    const element = observerRef.current

    if (!element || !hasNextPage || isFetchingNextPage) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNextPage()
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

   const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] })
    queryClient.invalidateQueries({ queryKey: ['todo'] })
  }

   const mutationAdd = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      setOpenAdd(false)
      refresh()
    }
  })

   const mutationEdit = useMutation({
    mutationFn: editTodo,
    onSuccess: () => {
      setEditingTodo(null)
      refresh()
    }
  })

   const mutationDelete = useMutation({
    mutationFn: deleteTodo,
    onSuccess: refresh
  })

   const mutationStatus = useMutation({
    mutationFn: changeStatus,
    onSuccess: refresh
  })

   const mutationImages = useMutation({
    mutationFn: addImages,
    onSuccess: refresh
  })

   const mutationDeleteImage = useMutation({
    mutationFn: deleteImage,
    onSuccess: refresh
  })

   const {
    data: selectedTodo,
    isPending: detailLoading
  } = useQuery({
    queryKey: ['todo', selectedId],
    queryFn: () => getTodoById(selectedId!),
    enabled: selectedId !== null
  })

   const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = new FormData(e.currentTarget)

    if (!form.get('dueDate')) {
      form.delete('dueDate')
    }

    mutationAdd.mutate(form)
  }

   const handleEdit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!editingTodo) return

    const form = new FormData(e.currentTarget)

    mutationEdit.mutate({
      id: editingTodo.id,
      body: {
        name: String(form.get('name')),
        description: String(form.get('description')),
        userId: Number(form.get('userId')),
        priority: form.get('priority') as Priority,
        dueDate: String(form.get('dueDate') || '') || null
      }
    })
  }

   const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedId || !e.target.files) return

    const files = Array.from(e.target.files)

    if (files.length) {
      mutationImages.mutate({
        id: selectedId,
        files
      })
    }

    e.target.value = ''
  }

  if (isPending) {
    return <h1 className="text-center text-2xl mt-20">Loading...</h1>
  }

  if (isError) {
    return (
      <h1 className="text-center text-red-500 mt-20">
        {error.message}
      </h1>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="max-w-6xl mx-auto">

         <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              My Todos
            </h1>
            <p className="text-slate-500">
              Manage your tasks
            </p>
          </div>

          <button
            onClick={() => setOpenAdd(true)}
            className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
          >
            + ADD TODO
          </button>
        </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {todos.map((el) => (
            <div
              key={el.id}
              className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200"
            >

              <div className="flex justify-between gap-3">
                <div>
                  <h2 className={`text-xl font-bold ${
                    el.isCompleted
                      ? 'line-through text-slate-400'
                      : 'text-slate-800'
                  }`}>
                    {el.name}
                  </h2>

                  <p className="text-slate-500 mt-2">
                    {el.description}
                  </p>
                </div>

                <span className={`h-fit px-3 py-1 rounded-full text-sm ${
                  el.priority === 'high'
                    ? 'bg-red-100 text-red-600'
                    : el.priority === 'medium'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {el.priority}
                </span>
              </div>

              <div className="text-sm text-slate-500 mt-4 space-y-1">
                <p>User ID: {el.userId}</p>
                <p>Due: {el.dueDate || 'No deadline'}</p>
                <p>
                  Status: {el.isCompleted ? 'Completed' : 'Active'}
                </p>
              </div>

               <div className="flex flex-wrap gap-2 mt-4">
                {el.images?.map((img) => (
                  <img
                    key={img.id}
                    src={img.url}
                    alt="Todo"
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                ))}
              </div>

               <div className="flex flex-wrap gap-2 mt-5">

                <button
                  onClick={() => mutationStatus.mutate(el.id)}
                  className="bg-green-100 text-green-700 px-3 py-2 rounded-lg"
                >
                  Toggle status
                </button>

                <button
                  onClick={() => setEditingTodo(el)}
                  className="bg-blue-100 text-blue-700 px-3 py-2 rounded-lg"
                >
                  Edit
                </button>

                <button
                  onClick={() => setSelectedId(el.id)}
                  className="bg-purple-100 text-purple-700 px-3 py-2 rounded-lg"
                >
                  Details
                </button>

                <button
                  onClick={() => {
                    if (confirm('Delete this todo?')) {
                      mutationDelete.mutate(el.id)
                    }
                  }}
                  className="bg-red-100 text-red-600 px-3 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

        </div>

        {todos.length === 0 && (
          <p className="text-center text-slate-500 py-12">
            No todos found.
          </p>
        )}

         <div ref={observerRef} className="h-10 mt-8" />

        {isFetchingNextPage && (
          <p className="text-center py-5 text-blue-600">
            Loading more todos...
          </p>
        )}

        {!hasNextPage && todos.length > 0 && (
          <p className="text-center py-5 text-slate-400">
            You have reached the end.
          </p>
        )}

         {openAdd && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

            <form
              onSubmit={handleAdd}
              className="bg-white p-6 rounded-2xl w-full max-w-lg space-y-4"
            >
              <h2 className="text-2xl font-bold">Add Todo</h2>

              <input
                name="name"
                placeholder="Todo name"
                required
                maxLength={100}
                className="border p-3 rounded-lg w-full"
              />

              <textarea
                name="description"
                placeholder="Description"
                required
                maxLength={1000}
                className="border p-3 rounded-lg w-full"
              />

              <input
                name="userId"
                type="number"
                placeholder="User ID"
                required
                className="border p-3 rounded-lg w-full"
              />

              <select
                name="priority"
                defaultValue="medium"
                className="border p-3 rounded-lg w-full"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>

              <input
                name="dueDate"
                type="date"
                className="border p-3 rounded-lg w-full"
              />

              <div>
                <label className="block mb-2">Images (required)</label>
                <input
                  name="images"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  multiple
                  required
                  className="border p-3 rounded-lg w-full"
                />
              </div>

              {mutationAdd.isError && (
                <p className="text-red-500">
                  {mutationAdd.error.message}
                </p>
              )}

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={mutationAdd.isPending}
                  className="bg-blue-600 text-white p-3 rounded-lg flex-1 disabled:opacity-50"
                >
                  {mutationAdd.isPending ? 'Saving...' : 'Save'}
                </button>

                <button
                  type="button"
                  onClick={() => setOpenAdd(false)}
                  className="bg-slate-200 p-3 rounded-lg flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

         {editingTodo && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

            <form
              onSubmit={handleEdit}
              className="bg-white p-6 rounded-2xl w-full max-w-lg space-y-4"
            >
              <h2 className="text-2xl font-bold">Edit Todo</h2>

              <input
                name="name"
                defaultValue={editingTodo.name}
                required
                maxLength={100}
                className="border p-3 rounded-lg w-full"
              />

              <textarea
                name="description"
                defaultValue={editingTodo.description}
                required
                maxLength={1000}
                className="border p-3 rounded-lg w-full"
              />

              <input
                name="userId"
                type="number"
                defaultValue={editingTodo.userId}
                required
                className="border p-3 rounded-lg w-full"
              />

              <select
                name="priority"
                defaultValue={editingTodo.priority}
                className="border p-3 rounded-lg w-full"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>

              <input
                name="dueDate"
                type="date"
                defaultValue={editingTodo.dueDate || ''}
                className="border p-3 rounded-lg w-full"
              />

              {mutationEdit.isError && (
                <p className="text-red-500">
                  {mutationEdit.error.message}
                </p>
              )}

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={mutationEdit.isPending}
                  className="bg-blue-600 text-white p-3 rounded-lg flex-1 disabled:opacity-50"
                >
                  {mutationEdit.isPending ? 'Updating...' : 'Update'}
                </button>

                <button
                  type="button"
                  onClick={() => setEditingTodo(null)}
                  className="bg-slate-200 p-3 rounded-lg flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

         {selectedId !== null && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

            <div className="bg-white p-6 rounded-2xl w-full max-w-lg space-y-4 max-h-[90vh] overflow-y-auto">

              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Todo Details</h2>

                <button
                  onClick={() => setSelectedId(null)}
                  className="text-2xl text-slate-500"
                >
                  ×
                </button>
              </div>

              {detailLoading && <p>Loading...</p>}

              {selectedTodo && (
                <>
                  <h3 className="text-xl font-bold">
                    {selectedTodo.name}
                  </h3>

                  <p>{selectedTodo.description}</p>
                  <p>Owner: {selectedTodo.owner?.name || 'Unknown'}</p>
                  <p>Priority: {selectedTodo.priority}</p>
                  <p>User ID: {selectedTodo.userId}</p>

                  <div className="grid grid-cols-2 gap-3">
                    {selectedTodo.images?.map((img) => (
                      <div key={img.id}>
                        <img
                          src={img.url}
                          alt="Todo"
                          className="w-full h-32 object-cover rounded-lg"
                        />

                        <button
                          onClick={() => mutationDeleteImage.mutate(img.id)}
                          className="bg-red-100 text-red-600 rounded-lg p-2 w-full mt-2"
                        >
                          Delete image
                        </button>
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block mb-2 font-medium">
                      Add more images
                    </label>

                    <input
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleImages}
                      className="border p-3 rounded-lg w-full"
                    />
                  </div>
                </>
              )}

              <button
                onClick={() => setSelectedId(null)}
                className="bg-slate-200 p-3 rounded-lg w-full"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default App
