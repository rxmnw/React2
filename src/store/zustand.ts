import { create } from 'zustand'

type User = {
    id: number
    name: string
}

type Store = {
    users: User[]
    addUser: (user: User) => void
    editUser: (user: User) => void
    deleteUser: (id: number) => void
}

export const useZustand = create<Store>((set) => ({
    users: [
        { id: 1, name: 'Hojiakbar' },
        { id: 2, name: 'Vali' }
    ],

    addUser: (user) => set((state) => ({
        users: [...state.users, user]
    })),

    editUser: (user) => set((state) => ({
        users: state.users.map((el) =>
            el.id === user.id ? user : el
        )
    })),

    deleteUser: (id) => set((state) => ({
        users: state.users.filter((el) => el.id !== id)
    }))
}))