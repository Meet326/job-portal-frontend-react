import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = import.meta.env.VITE_API_URL;

export const adminAPI = createApi({
    reducerPath: "adminAPI",
    baseQuery: fetchBaseQuery({
        baseUrl: BASE_URL,
        credentials: "include"
    }),
    endpoints: (builder) => ({

        getAllUsers: builder.query({
            query: () => "/admin/users"
        }),

        deleteUser: builder.mutation({
            query: (userId) => ({
                url: `/admin//delete/user/${userId}`,
                method: "DELETE"
            })
        }),

        getAllJobs: builder.query({
            query: () => "/admin/jobs"
        }),

        deleteJob: builder.mutation({
            query: (jobId) => ({
                url: `/admin//delete/job/${jobId}`,
                method: "DELETE"
            })
        }),

        getAllApplications: builder.query({
            query: () => "/admin/applications"
        }),


    })
});

export const {
    useGetAllUsersQuery,
    useDeleteUserMutation,
    useGetAllJobsQuery,
    useDeleteJobMutation,
    useGetAllApplicationsQuery
} = adminAPI