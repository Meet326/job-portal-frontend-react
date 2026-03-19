import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = import.meta.env.VITE_API_URL;

export const jobAPI = createApi({
    reducerPath: "jobAPI",
    baseQuery: fetchBaseQuery({
        baseUrl: BASE_URL,
        credentials: "include",
    }),
    endpoints: (builder) => ({

        getAllJobs: builder.query({
            query: () => "/job/all"
        }),

        getJobById: builder.query({
            query: (id) => `/job/${id}`
        }),

        getMyJobs: builder.query({
            query: () => "/job/my-jobs"
        }),

        createJob: builder.mutation({
            query: (data) => ({
                url: "/job/create",
                method: "POST",
                body: data
            })
        }),

        updateJob: builder.mutation({
            query: ({id, data}) => ({
                url: `/job/update/${id}`,
                method: "PATCH",
                body: data
            })
        }),

        deleteJob: builder.mutation({
            query: (id) => ({
                url: `/job/delete/${id}`,
                method: "DELETE",
            })
        })

    })
});

export const {
    useGetAllJobsQuery,
    useGetJobByIdQuery,
    useGetMyJobsQuery,
    useCreateJobMutation,
    useUpdateJobMutation,
    useDeleteJobMutation
} = jobAPI