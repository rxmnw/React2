import axios  from 'axios';
 import { createAsyncThunk } from '@reduxjs/toolkit';
export const api = 'https://to-dos-api.softclub.tj/api/todos'
 export const getData = createAsyncThunk('todo/getData', async () => {
    try {
        const {data} = await axios.get(api)
        return data
    } catch (error) {
        console.error(error);
    }
 })