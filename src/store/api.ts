import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";
import type {
  AdminUser,
  AuthResponse,
  MeResponse,
  Teacher,
  TeacherContact,
} from "../types";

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
  tagTypes: ["Users", "Teachers", "Me"],
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
    }),
    register: builder.mutation<AuthResponse, Record<string, unknown>>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),
    getMe: builder.query<MeResponse, void>({
      query: () => "/auth/me",
      providesTags: ["Me"],
    }),
    updatePhoto: builder.mutation<{ photo: string }, string>({
      query: (photo) => ({ url: "/profile/photo", method: "PATCH", body: { photo } }),
      invalidatesTags: ["Me", "Teachers"],
    }),
    getTeachers: builder.query<Teacher[], Record<string, string> | void>({
      query: (params) => ({ url: "/teachers", params: params ?? undefined }),
      providesTags: ["Teachers"],
    }),
    getTeacher: builder.query<Teacher, string>({
      query: (id) => `/teachers/${id}`,
      providesTags: ["Teachers"],
    }),
    getTeacherContact: builder.query<TeacherContact, string>({
      query: (id) => `/teachers/${id}/contact`,
    }),
    getUsers: builder.query<AdminUser[], void>({
      query: () => "/admin/users",
      providesTags: ["Users"],
    }),
    approveTeacher: builder.mutation<AdminUser, string>({
      query: (id) => ({ url: `/admin/teachers/${id}/approve`, method: "PATCH" }),
      invalidatesTags: ["Users", "Teachers"],
    }),
    unapproveTeacher: builder.mutation<AdminUser, string>({
      query: (id) => ({ url: `/admin/teachers/${id}/unapprove`, method: "PATCH" }),
      invalidatesTags: ["Users", "Teachers"],
    }),
    deleteUser: builder.mutation<{ message: string }, string>({
      query: (id) => ({ url: `/admin/users/${id}`, method: "DELETE" }),
      invalidatesTags: ["Users", "Teachers"],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetMeQuery,
  useUpdatePhotoMutation,
  useGetTeachersQuery,
  useGetTeacherQuery,
  useGetTeacherContactQuery,
  useGetUsersQuery,
  useApproveTeacherMutation,
  useUnapproveTeacherMutation,
  useDeleteUserMutation,
} = api;