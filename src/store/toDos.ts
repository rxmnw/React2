
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import type { IData, IUser, IAdd, IEdit } from '../types/todoTypes'

export const todosApi = createApi({
  reducerPath: 'todos',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://to-dos-api.softclub.tj/api/todos'
  }),

  tagTypes: ['Todos'],

  keepUnusedDataFor: 60,

  endpoints: (build) => ({

    // GET ALL
    getUsers: build.query<IUser, void>({
      query: () => '',

      providesTags: ['Todos']
    }),

    // GET BY ID
    getTodoById: build.query<IData, number>({
      query: (id) => `/${id}`,

      providesTags: (result, error, id) => [
        { type: 'Todos', id }
      ]
    }),

    // POST
    addTodo: build.mutation<IData, IAdd>({
      query: (data) => ({
        url: '',
        method: 'POST',
        body: data
      }),

      invalidatesTags: ['Todos']
    }),

    // PUT
    editTodo: build.mutation<IData, IEdit>({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: data
      }),

      invalidatesTags: ['Todos']
    }),

    // DELETE
    deleteTodo: build.mutation<null, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE'
      }),

      invalidatesTags: ['Todos']
    }),

    // PATCH STATUS
    changeStatus: build.mutation<IData, number>({
      query: (id) => ({
        url: `/${id}/status`,
        method: 'PATCH'
      }),

      invalidatesTags: ['Todos']
    }),

    // INFINITE QUERY
    getFullTodo: build.infiniteQuery<IUser, void, number>({

      infiniteQueryOptions: {
        initialPageParam: 1,

        getNextPageParam: (lastPage, allPages, lastPageParam) => {
          if (lastPageParam < lastPage.totalPages) {
            return lastPageParam + 1
          }

          return undefined
        }
      },

      query({ pageParam }) {
        return `?page=${pageParam}`
      },

      providesTags: ['Todos']
    })
  })
})

export const {
  useGetUsersQuery,
  useGetTodoByIdQuery,
  useAddTodoMutation,
  useEditTodoMutation,
  useDeleteTodoMutation,
  useChangeStatusMutation,
  useGetFullTodoInfiniteQuery
} = todosApi
