import { createSlice } from '@reduxjs/toolkit'

type User = {
    id: number
    age: number
}

const initialState: { users: User[] } = {
    users: [
        { id: 1, age: 17 },
        { id: 2, age: 18 }
    ]
}

const userSlice = createSlice({
    name: 'users',
    initialState,

    reducers: {
        addUser: (state, action) => {
            state.users.push(action.payload)
        },

        editUser: (state, action) => {
            state.users = state.users.map((el) =>
                el.id === action.payload.id ? action.payload : el
            )
        },

        deleteUser: (state, action) => {
            state.users = state.users.filter((el) =>
                el.id !== action.payload
            )
        }
    }
})

export const { addUser, editUser, deleteUser } = userSlice.actions

export default userSlice.reducer