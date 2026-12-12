import { atom } from 'jotai'

type User = {
    id: number
    city: string
}

export const usersAtom = atom<User[]>([
    { id: 1, city: 'Dushanbe' },
    { id: 2, city: 'Khujand' }
])