import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
 
 export const todosApi = createApi({
  reducerPath: 'todos',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://to-dos-api.softclub.tj/api/todos' }),
  endpoints: (build) => ({
    getUsers: build.query<Pokemon, null>({
      query: () => ``,
    }),
  }),
})
 
export const { useGetUsersQuery } = todosApi