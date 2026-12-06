 import axios from "axios";
import { data } from "react-router";
import { create } from "zustand";

const API = 'https://6aaa8c3cff4dd5698b4eae6b.mockapi.io/data'

 export const useData = create((set) => ({
    data : [{id:1, name : 'Hojiakbar', age : 17},{id:2, name : 'Qrbon', age : 18},{id:3, name : 'Vali', age : 15}],
    dataList : [],


getData : async () => {
    try {
     const {data} = await axios.get (API) 
     set (( ) => ({dataList : data})) 
    } catch (error) {
        console.error(error);
    }
},

 deletEUser: async (id) => {
        try {
            await axios.delete(`${API}/${id}`);

            set((state) => ({
                dataList: state.dataList.filter((el) => el.id !== id)
            }));
        } catch (error) {
            console.error(error);
        }
    },


adUser: async (user) => {
        try {
            const { data } = await axios.post(API, user);

            set((state) => ({
                dataList: [...state.dataList, data]
            }));
        } catch (error) {
            console.error(error);
        }
    },


EditUser: async (user) => {
        try {
            const { data } = await axios.put(`${API}/${user.id}`, user);

            set((state) => ({
                dataList: state.dataList.map((el) =>
                    el.id === data.id ? data : el
                )
            }));
        } catch (error) {
            console.error(error);
        }
    },


     deleteUser : (id) =>  set((state) => ({data : state.data.filter((el) => el.id !== id)})),
     addUser : (user) => set((state) => ({data : [...state.data, user]})), 
     editUser : (user) =>  set ((state) => ({data : state.data.map((el) => el.id == user.id ? user : el) }))
  }))