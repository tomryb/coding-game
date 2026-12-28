import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001",
  }),
  endpoints: (builder) => ({
    getHealth: builder.query<{ status: "ok" }, void>({
      query: () => "/api/health",
    }),
    getProfiles: builder.query<Array<{ id: string; name: string; color: string }>, void>({
      query: () => "/api/profiles",
      providesTags: ["Profiles"],
    }),
    createProfile: builder.mutation<
      { id: string; name: string; color: string },
      { name: string; color?: string }
    >({
      query: (body) => ({
        url: "/api/profiles",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Profiles"],
    }),
    getLessons: builder.query<
      Array<{ id: string; slug: string; title: string; description: string; order: number }>,
      void
    >({
      query: () => "/api/lessons",
    }),
    getProgress: builder.query<
      Array<{
        id: string;
        completed: boolean;
        attempts: number;
        stars: number;
        lesson: { slug: string; title: string };
      }>,
      string
    >({
      query: (childId) => `/api/progress/${encodeURIComponent(childId)}`,
      providesTags: ["Progress"],
    }),
    saveProgress: builder.mutation<
      unknown,
      { childId: string; lessonSlug: string; completed: boolean; attempts: number; stars: number }
    >({
      query: ({ childId, lessonSlug, ...body }) => ({
        url: `/api/progress/${encodeURIComponent(childId)}/${encodeURIComponent(lessonSlug)}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Progress"],
    }),
  }),
  tagTypes: ["Profiles", "Progress"],
});

export const {
  useGetHealthQuery,
  useGetProfilesQuery,
  useGetLessonsQuery,
  useGetProgressQuery,
  useSaveProgressMutation,
  useCreateProfileMutation,
} = api;
