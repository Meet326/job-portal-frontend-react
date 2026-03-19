import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = import.meta.env.VITE_API_URL;

export const companyAPI = createApi({
    reducerPath: "companyApi",
    baseQuery: fetchBaseQuery({
        baseUrl: BASE_URL,
        credentials: "include",
    }),
    tagTypes: ['Company'],
    endpoints: (builder) => ({

        getCompany: builder.query({
            query: () => "/company/my",
            providesTags: ['Company']
        }),

        createCompany: builder.mutation({
            query: (data) => ({
                url: "/company/create",
                method: "POST",
                body: data
            }),
            invalidatesTags: ['Company']
        }),

        updateCompany: builder.mutation({
            query: ({ id, data }) => ({
                url: `/company/update/${id}`,
                method: "PATCH",
                body: data
            }),
            invalidatesTags: ['Company']
        })

    })
});

export const {
    useGetCompanyQuery,
    useCreateCompanyMutation,
    useUpdateCompanyMutation
} = companyAPI