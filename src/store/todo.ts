import { create } from "zustand";

export const useData = create((set, get) => ({
    data : [
        {
            id : 1, 
            name : 'Hojiakbar', 
            age : 17
        },
        {
            id : 2, 
            name : 'Alisher', 
            age : 18
        },
        {
            id : 3, 
            name : 'Abdullo', 
            age : 20
        }
    ],
    deleteUser : (id) =>  set((state) => ({
        data : state.data.filter(el => el.id != id)
    })),
   addUser : (user) => set((state) => ({
    data : [...state.data, user]
   })), 
   editUser : (user) => set((state) => ({
    data : state.data.map((e) => e.id == user.id ? user : e)
   }))
     

}))