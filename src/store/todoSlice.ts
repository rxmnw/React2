import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

type User = {
  id: number
  name: string
  age: string
}

type TodoState = {
  data: User[]
}

const initialState: TodoState = {
  data: [
    { id: 1, name: 'Hojiakbar', age: '17' },
    { id: 2, name: 'Alisher', age: '18' },
    { id: 3, name: 'Abdullo', age: '20' }
  ]
}

const todoSlice = createSlice({
  name: 'todo',
  initialState,

  reducers: {
    // ADD
    addUser: (state, action: PayloadAction<User>) => {
      state.data.push(action.payload)
    },

    // DELETE
    deleteUser: (state, action: PayloadAction<number>) => {
      state.data = state.data.filter(
        el => el.id !== action.payload
      )
    },

    // EDIT
    editUser: (state, action: PayloadAction<User>) => {
      state.data = state.data.map(el =>
        el.id === action.payload.id ? action.payload : el
      )
    }
  }
})

export const { addUser, deleteUser, editUser } = todoSlice.actions

export default todoSlice.reducer