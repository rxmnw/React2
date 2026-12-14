
import axios from 'axios'
import { atom } from 'jotai'

const API = 'https://to-dos-api.softclub.tj/api/users'

export type User = {
  id: number
  name: string
  age: number
  status?: boolean
  createdAt?: string
}

 
export const dataAtom = atom<User[]>([
  { id: 1, name: 'Muhammad', age: 17 },
  { id: 2, name: 'Vali', age: 18 },
])

export const addUserAtom = atom(
  null,
  (get, set, user: User) => {
    set(dataAtom, [...get(dataAtom), user])
  }
)

export const deleteUserAtom = atom(
  null,
  (get, set, id: number) => {
    set(dataAtom, get(dataAtom).filter((e) => e.id !== id))
  }
)

export const editUserAtom = atom(
  null,
  (get, set, user: User) => {
    set(
      dataAtom,
      get(dataAtom).map((e) => e.id === user.id ? user : e)
    )
  }
)

 
export const asyncDataAtom = atom<User[]>([])
export const loadingAtom = atom(false)
export const errorAtom = atom<string | null>(null)

 export const getDataAtom = atom(
  null,
  async (get, set) => {
    try {
      set(loadingAtom, true)
      set(errorAtom, null)

      const res = await axios.get(API)

      set(asyncDataAtom, res.data.data)
    } catch (error) {
      set(errorAtom, 'Error getting users')
    } finally {
      set(loadingAtom, false)
    }
  }
)

 export const addUserAsyncAtom = atom(
  null,
  async (get, set, user: Omit<User, 'id'>) => {
    try {
      set(loadingAtom, true)
      set(errorAtom, null)

      const res = await axios.post(API, user)

      set(asyncDataAtom, [...get(asyncDataAtom), res.data])
    } catch (error) {
      set(errorAtom, 'Error adding user')
    } finally {
      set(loadingAtom, false)
    }
  }
)


export const editUserAsyncAtom = atom(
  null,
  async (get, set, user: User) => {
    try {
      set(loadingAtom, true)
      set(errorAtom, null)

      const res = await axios.put(`${API}/${user.id}`, user)

      set(
        asyncDataAtom,
        get(asyncDataAtom).map((e) =>
          e.id === user.id ? res.data : e
        )
      )
    } catch (error) {
      set(errorAtom, 'Error editing user')
    } finally {
      set(loadingAtom, false)
    }
  }
)

 export const deleteUserAsyncAtom = atom(
  null,
  async (get, set, id: number) => {
    try {
      set(loadingAtom, true)
      set(errorAtom, null)

      await axios.delete(`${API}/${id}`)

      set(
        asyncDataAtom,
        get(asyncDataAtom).filter((e) => e.id !== id)
      )
    } catch (error) {
      set(errorAtom, 'Error deleting user')
    } finally {
      set(loadingAtom, false)
    }
  }
)
