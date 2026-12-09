import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import type { User, UsersResponse, UserForm } from "../../../types/user";

export const api = "https://to-dos-api.softclub.tj/api/users";

interface UsersState {
  data: User[];
  isLoading: boolean;
  isDeleting: boolean;
  searchInp: string;
}

const initialState: UsersState = {
  data: [],
  isLoading: false,
  isDeleting: false,
  searchInp: "",
};

export const getUsers = createAsyncThunk("users/getUsers", async () => {
  try {
    const { data } = await axios.get<UsersResponse>(api);
    return data;
  } catch (error) {
    console.error(error);
  }
});

export const deleteUser = createAsyncThunk("users/deleteUser", async (id: number, { dispatch }) => {
  try {
    await axios.delete(api + "/" + id);
    dispatch(getUsers());
  } catch (error) {
    console.error(error);
  }
});

export const editUser = createAsyncThunk("users/editUser", async (user: User, { dispatch }) => {
  try {
    await axios.put(api + "/" + user.id, user);
    dispatch(getUsers());
  } catch (error) {
    console.error(error);
  }
})

export const addUser = createAsyncThunk("users/addUser", async (user: UserForm, { dispatch }) => {
  try {
    await axios.post(api, user)
    dispatch(getUsers())
  } catch (error) {
    console.error(error)
  }
})

export const usersSlice = createSlice({
  name: "users",
  initialState,

  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.searchInp = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getUsers.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.isLoading = false;

        if (action.payload) {
          state.data = action.payload.data;
        }
      })
      .addCase(deleteUser.pending, (state) => {
        state.isDeleting = true;
      })
      .addCase(deleteUser.fulfilled, (state) => {
        state.isDeleting = false;
      })
  },
});

export const { setSearch } = usersSlice.actions;

export default usersSlice.reducer