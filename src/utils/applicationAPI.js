import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = import.meta.env.VITE_API_URL;
export const applicationAPI = createApi({
    reducerPath: "applicationAPI",
    baseQuery: fetchBaseQuery({
        baseUrl: BASE_URL,
        credentials: "include"
    }),
    endpoints: (builder) => ({

        applyJob: builder.mutation({
            query: (jobId) => ({
                url: `/application/apply/${jobId}`,
                method: "POST"
            })
        }),

        seekerApplication: builder.query({
            query: () => "/application/my-applications/seeker"
        }),

        employerApplication: builder.query({
            query: () => "/application/my-applications/employer"
        }),

        getAllAppllicationOfJob: builder.query({
            query: (jobId) => `/application/${jobId}`
        }),

        updateStatus: builder.mutation({
            query: ({ appId, status }) => ({
                url: `/application/status/${appId}`,
                method: "PATCH",
                body: {status}
            })
        })

    })
});

export const {
    useApplyJobMutation,
    useSeekerApplicationQuery,
    useEmployerApplicationQuery,
    useGetAllAppllicationOfJobQuery,
    useUpdateStatusMutation
} = applicationAPI