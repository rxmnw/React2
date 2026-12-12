import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from './store.redux'
 

export const todoSlice = createSlice({
  name: 'todo',
   initialState : [
    {
        id : 1, 
        age : 17, 
    }
   ],
  reducers: {
  }
})

 
 export const selectCount = (state: RootState) => state.todo

export default todoSlice.reducer
