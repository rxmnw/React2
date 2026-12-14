
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'

const API = 'https://to-dos-api.softclub.tj/api/users'

export type User = {
  id: number
  name: string
  age: number
  status?: boolean
  createdAt?: string
}

type Data = {
  data: User[]
  asyncData: User[]
  loading: boolean
  error: string | null
}

const initialState: Data = {
  data: [
    { id: 1, name: 'Muhammad', age: 17 },
    { id: 2, name: 'Vali', age: 18 },
  ],
  asyncData: [],
  loading: false,
  error: null
}



export const getData = createAsyncThunk(
  'users/getData',
  async () => {
    const res = await axios.get(API)
    return res.data.data as User[]
  }
)

 export const addUserAsync = createAsyncThunk(
  'users/addUserAsync',
  async (user: Omit<User, 'id'>) => {
    const res = await axios.post(API, user)
    return res.data as User
  }
)

 export const editUserAsync = createAsyncThunk(
  'users/editUserAsync',
  async (user: User) => {
    const res = await axios.put(`${API}/${user.id}`, user)
    return res.data as User
  }
) 
export const deleteUserAsync = createAsyncThunk(
  'users/deleteUserAsync',
  async (id: number) => {
    await axios.delete(`${API}/${id}`)
    return id
  }
)

 
const userSlice = createSlice({
  name: 'users',
  initialState,

  reducers: {
 
    addUser: (state, action: PayloadAction<User>) => {
      state.data.push(action.payload)
    },

    deleteUser: (state, action: PayloadAction<number>) => {
      state.data = state.data.filter(
        (e) => e.id !== action.payload
      )
    },

    editUser: (state, action: PayloadAction<User>) => {
      state.data = state.data.map((e) =>
        e.id === action.payload.id ? action.payload : e
      )
    }
  },

  extraReducers: (builder) => {
     builder
      .addCase(getData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getData.fulfilled, (state, action) => {
        state.loading = false
        state.asyncData = action.payload
      })
      .addCase(getData.rejected, (state) => {
        state.loading = false
        state.error = 'Error getting users'
      })

    
    builder
      .addCase(addUserAsync.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addUserAsync.fulfilled, (state, action) => {
        state.loading = false
        state.asyncData.push(action.payload)
      })
      .addCase(addUserAsync.rejected, (state) => {
        state.loading = false
        state.error = 'Error adding user'
      })

     builder
      .addCase(editUserAsync.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(editUserAsync.fulfilled, (state, action) => {
        state.loading = false
        state.asyncData = state.asyncData.map((e) =>
          e.id === action.payload.id ? action.payload : e
        )
      })
      .addCase(editUserAsync.rejected, (state) => {
        state.loading = false
        state.error = 'Error editing user'
      })

    
    builder
      .addCase(deleteUserAsync.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteUserAsync.fulfilled, (state, action) => {
        state.loading = false
        state.asyncData = state.asyncData.filter(
          (e) => e.id !== action.payload
        )
      })
      .addCase(deleteUserAsync.rejected, (state) => {
        state.loading = false
        state.error = 'Error deleting user'
      })
  }
})

export const { addUser, deleteUser, editUser } = userSlice.actions

export default userSlice.reducer
