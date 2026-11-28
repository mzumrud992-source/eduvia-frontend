import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";
import type { AuthResponse, Teacher } from "../types";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
    }),
    register: builder.mutation<AuthResponse, Record<string, unknown>>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),
    getTeachers: builder.query<Teacher[], Record<string, string> | void>({
      query: (params) => ({ url: "/teachers", params: params ?? undefined }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useGetTeachersQuery } = api;