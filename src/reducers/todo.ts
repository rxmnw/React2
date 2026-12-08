
import { createSlice } from "@reduxjs/toolkit";

type Todo = {
    id: number;
    name: string;
    age: number;
};

const initialState: Todo[] = [
    { id: 1, name: "Ali", age: 17 },
    { id: 2, name: "Vali", age: 18 },
    { id: 3, name: "Hasan", age: 16 },
];

export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {

         deleteUser: (state, action) => {
            return state.filter((el) => el.id !== action.payload);
        },

         addUser: (state, action) => {
            state.push(action.payload);
        },

         editUser: (state, action) => {
            const index = state.findIndex(
                (el) => el.id === action.payload.id
            );

            if (index !== -1) {
                state[index] = action.payload;
            }
        },

    }
});

export const { deleteUser, addUser, editUser } = todoSlice.actions;

export default todoSlice.reducer;
