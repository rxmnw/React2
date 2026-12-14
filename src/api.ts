
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { IData, IUser, IStats, IEdit } from './types'

export const usersApi = createApi({
  reducerPath: 'todo',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://to-dos-api.softclub.tj/api/todos'
  }),

  endpoints: (builder) => ({

    // 1. GET — все задачи
    getUsers: builder.query<IUser, null>({
      query: () => ''
    }),

    // 2. POST — добавить задачу
    addUsers: builder.mutation<IData, FormData>({
      query: (data) => ({
        url: '',
        method: 'POST',
        body: data
      })
    }),

    // 3. GET — статистика
    getStats: builder.query<IStats, number | null>({
      query: (userId) => ({
        url: '/stats',
        params: userId ? { userId } : {}
      })
    }),

    // 4. GET — одна задача
    getUserById: builder.query<IData, number>({
      query: (id) => `/${id}`
    }),

    // 5. PUT — изменить задачу
    editUsers: builder.mutation<IData, IEdit>({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: data
      })
    }),

    // 6. DELETE — удалить задачу
    deleteUsers: builder.mutation<null, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE'
      })
    }),

    // 7. PATCH — переключить статус
    changeStatus: builder.mutation<IData, number>({
      query: (id) => ({
        url: `/${id}/status`,
        method: 'PATCH'
      })
    }),

    // 8. POST — добавить картинки
    addImages: builder.mutation<IData, { id: number; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/${id}/images`,
        method: 'POST',
        body: data
      })
    }),

    // 9. DELETE — удалить картинку
    deleteImage: builder.mutation<null, number>({
      query: (imageId) => ({
        url: `/images/${imageId}`,
        method: 'DELETE'
      })
    })

  })
})

export const {
  useGetUsersQuery,
  useAddUsersMutation,
  useGetStatsQuery,
  useGetUserByIdQuery,
  useEditUsersMutation,
  useDeleteUsersMutation,
  useChangeStatusMutation,
  useAddImagesMutation,
  useDeleteImageMutation
} = usersApi
