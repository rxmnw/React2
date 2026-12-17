
import axios from 'axios'

const api = 'https://to-dos-api.softclub.tj/api/todos'

export type Priority = 'low' | 'medium' | 'high'

export type TodoImage = {
  id: number
  url: string
}

export type Todo = {
  id: number
  name: string
  description: string
  isCompleted: boolean
  priority: Priority
  dueDate: string | null
  createdAt: string
  updatedAt: string
  userId: number
  owner?: {
    id: number
    name: string
  }
  images: TodoImage[]
}

export type TodoParams = {
  userId?: number
  search?: string
  isCompleted?: boolean
  priority?: Priority
  sortBy?: 'createdAt' | 'name' | 'dueDate' | 'priority'
  sortOrder?: 'asc' | 'desc'
  page?: number
  pageSize?: number
}

export type TodoResponse = {
  data: Todo[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}

export type TodoStats = {
  total: number
  completed: number
  active: number
  overdue: number
  byPriority: {
    low: number
    medium: number
    high: number
  }
}

export type TodoBody = {
  name: string
  description: string
  userId: number
  priority: Priority
  dueDate: string | null
}

 export async function getData(params: TodoParams) {
  const { data } = await axios.get<TodoResponse>(api, {
    params
  })

  return data
}

 export async function addTodo(formData: FormData) {
  const { data } = await axios.post(api, formData)

  return data
}

 export async function getStats(userId?: number) {
  const { data } = await axios.get<TodoStats>(api + '/stats', {
    params: userId ? { userId } : {}
  })

  return data
}

 export async function getTodoById(id: number) {
  const { data } = await axios.get<Todo>(api + '/' + id)

  return data
}

 export async function editTodo({
  id,
  body
}: {
  id: number
  body: TodoBody
}) {
  const { data } = await axios.put(api + '/' + id, body)

  return data
}

 export async function deleteTodo(id: number) {
  const { data } = await axios.delete(api + '/' + id)

  return data
}

 export async function changeStatus(id: number) {
  const { data } = await axios.patch(api + '/' + id + '/status')

  return data
}

 export async function addImages({
  id,
  files
}: {
  id: number
  files: File[]
}) {
  const formData = new FormData()

  files.forEach((file) => {
    formData.append('images', file)
  })

  const { data } = await axios.post(
    api + '/' + id + '/images',
    formData
  )

  return data
}

 export async function deleteImage(imageId: number) {
  const { data } = await axios.delete(
    api + '/images/' + imageId
  )

  return data
}
