
import { create } from 'zustand'
import axios from 'axios'

type User = {
  id: number
  name: string
  age: number
  status: boolean
  createdAt: string
}

const API = 'https://to-dos-api.softclub.tj/api/users'

type Data = {
  data: User[]
  loading: boolean
  error: string | null

   addUser: (user: User) => void
  deleteUser: (id: number) => void
  editUser: (user: User) => void

   getData: () => Promise<void>
  addUserAsync: (user: User) => Promise<void>
  editUserAsync: (user: User) => Promise<void>
  deleteUserAsync: (id: number) => Promise<void>
}

export const useData = create<Data>((set) => ({
  data: [
    { id: 1, name: 'Muhammad', age: 17, status: true, createdAt: '' },
    { id: 2, name: 'Vali', age: 18, status: true, createdAt: '' },
  ],

  loading: false,
  error: null,

 
  addUser: (user) =>
    set((state) => ({
      data: [...state.data, user]
    })),

  deleteUser: (id) =>
    set((state) => ({
      data: state.data.filter((e) => e.id !== id)
    })),

  editUser: (user) =>
    set((state) => ({
      data: state.data.map((e) =>
        e.id === user.id ? user : e
      )
    })),

 
   getData: async () => {
    set({ loading: true, error: null })

    try {
      let res = await axios.get(API)

      set({
        data: res.data.data,
        loading: false
      })
    } catch (error) {
      set({
        error: (error as Error).message,
        loading: false
      })
    }
  },

   addUserAsync: async (user) => {
    set({ loading: true, error: null })

    try {
      let res = await axios.post(API, {
        name: user.name,
        age: user.age,
        status: user.status
      })

      set((state) => ({
        data: [...state.data, res.data],
        loading: false
      }))
    } catch (error) {
      set({
        error: (error as Error).message,
        loading: false
      })
    }
  },

   editUserAsync: async (user) => {
    set({ loading: true, error: null })

    try {
      let res = await axios.put(`${API}/${user.id}`, {
        name: user.name,
        age: user.age,
        status: user.status
      })

      set((state) => ({
        data: state.data.map((e) =>
          e.id === user.id ? res.data : e
        ),
        loading: false
      }))
    } catch (error) {
      set({
        error: (error as Error).message,
        loading: false
      })
    }
  },

   deleteUserAsync: async (id) => {
    set({ loading: true, error: null })

    try {
      await axios.delete(`${API}/${id}`)

      set((state) => ({
        data: state.data.filter((e) => e.id !== id),
        loading: false
      }))
    } catch (error) {
      set({
        error: (error as Error).message,
        loading: false
      })
    }
  }
}))
