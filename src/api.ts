
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { IData, IUser, IStats, IEdit } from './types'

export const usersApi = createApi({
  reducerPath: 'todo',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://to-dos-api.softclub.tj/api/todos'
  }),

  endpoints: (builder) => ({

     getUsers: builder.query<IUser, null>({
      query: () => ''
    }),

     addUsers: builder.mutation<IData, FormData>({
      query: (data) => ({
        url: '',
        method: 'POST',
        body: data
      })
    }),

     getStats: builder.query<IStats, number | null>({
      query: (userId) => ({
        url: '/stats',
        params: userId ? { userId } : {}
      })
    }),

     getUserById: builder.query<IData, number>({
      query: (id) => `/${id}`
    }),

     editUsers: builder.mutation<IData, IEdit>({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: data
      })
    }),

     deleteUsers: builder.mutation<null, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE'
      })
    }),

     changeStatus: builder.mutation<IData, number>({
      query: (id) => ({
        url: `/${id}/status`,
        method: 'PATCH'
      })
    }),

     addImages: builder.mutation<IData, { id: number; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/${id}/images`,
        method: 'POST',
        body: data
      })
    }),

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
