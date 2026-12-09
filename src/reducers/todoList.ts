import { todoSlice } from './todoList';
import { createSlice } from '@reduxjs/toolkit';
 import { getData } from '../api/todo';

export const todoSlice = createSlice({
name : "todo", 
initialState : {
    data: [], 
    page : 0,
}, 
reducers : {}, 
extraReducers : (builder) => {
    builder.addCase(getData.fulfilled, (state, action) => {
        state.data = action.payload.data
        state.page = action.payload.page
    })
}
})

export const {} = todoSlice.actions

export default todoSlice.reducer