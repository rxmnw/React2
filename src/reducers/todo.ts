import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { Todo, TodosResponse } from "../types/todo";

export const api = "https://to-dos-api.softclub.tj/api/todos";

interface TodosState {
  data: Todo[];
  isLoading: boolean;
}

const initialState: TodosState = {
  data: [],
  isLoading: false,
};

export const getTodos = createAsyncThunk("todos/getTodos", async () => {
  try {
    const { data } = await axios.get<TodosResponse>(api);
    return data;
  } catch (error) {
    console.error(error);
  }
});

export const addTodo = createAsyncThunk("todos/addTodo", async (formData: FormData, { dispatch }) => {
  try {
    await axios.post(api, formData);
    dispatch(getTodos());
  } catch (error) {
    console.error(error);
  }
});

export const editTodo = createAsyncThunk("todos/editTodo", async (todo: Todo, { dispatch }) => {
  try {
    await axios.put(api + "/" + todo.id, {
      name: todo.name,
      description: todo.description,
      priority: todo.priority,
      dueDate: todo.dueDate,
      userId: todo.userId,
    });
    dispatch(getTodos());
  } catch (error) {
    console.error(error);
  }
});

export const deleteTodo = createAsyncThunk("todos/deleteTodo", async (id: number, { dispatch }) => {
  try {
    await axios.delete(api + "/" + id);
    dispatch(getTodos());
  } catch (error) {
    console.error(error);
  }
});

export const toggleStatus = createAsyncThunk("todos/toggleStatus", async (id: number, { dispatch }) => {
  try {
    await axios.patch(api + "/" + id + "/status");
    dispatch(getTodos());
  } catch (error) {
    console.error(error);
  }
});

export const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTodos.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getTodos.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.data = action.payload.data;
        }
      });
  },
});

export default todosSlice.reducer;