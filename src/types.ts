
export type Image = {
  id: number
  url: string
}

export type Owner = {
  id: number
  name: string
}

export type IData = {
  id: number
  name: string
  description: string
  isCompleted: boolean
  priority: 'low' | 'medium' | 'high'
  dueDate: string | null
  createdAt: string
  updatedAt: string
  userId: number
  owner: Owner
  images: Image[]
}

export interface IUser {
  data: IData[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}

export type IStats = {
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

export type IAdd = {
  name: string
  description: string
  priority: 'low' | 'medium' | 'high'
  dueDate?: string
  userId: number
}

export type IEdit = {
  id: number
  data: IAdd
}
