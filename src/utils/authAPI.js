import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { LoginUser, LogoutUser } from "../store/authSlice";
import authSlice from "../store/authSlice.js"
import { companyAPI } from "./companyAPI.js";

const BASE_URL = import.meta.env.VITE_API_URL;

const baseQuery = fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: "include",
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
    let result = await baseQuery(args, api, extraOptions);

    if (result?.error?.status === 401) {

        const refreshResult = await baseQuery("/auth/refresh-access", api, extraOptions);

        if (refreshResult?.data?.accessToken) {

            result = await baseQuery(args, api, extraOptions);

        } else {
            api.dispatch(LogoutUser());
        }
    }

    return result;
};

export const authAPI = createApi({
    reducerPath: "authAPI",
    baseQuery: baseQueryWithReauth,
    tagTypes: ["User"],
    endpoints: (builder) => ({

        registerUser: builder.mutation({
            query: (data) => ({
                url: "/auth/register",
                method: "POST",
                body: data
            }),
            invalidatesTags: ['User']
        }),

        loginUser: builder.mutation({
            query: (data) => ({
                url: "/auth/login",
                method: "POST",
                body: data
            }),
            async onQueryStarted(_, { queryFulfilled, dispatch }) {
                try {
                    const result = await queryFulfilled
                    dispatch(LoginUser(result.data.data.loginUser));
                } catch (error) {
                    console.error(error);
                }
            },
            invalidatesTags: ['User']
        }),

        logoutUser: builder.mutation({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
            async onQueryStarted(_, { queryFulfilled, dispatch }) {
                try {
                    await queryFulfilled;
                    dispatch(LogoutUser());
                } catch (err) {
                    console.error("Logout failed", err);
                    dispatch(LogoutUser());
                    dispatch(authSlice.util.resetApiState());
                    companyAPI.util.resetApiState();
                }
            },
            invalidatesTags: ['User']
        }),

        loadUser: builder.query({
            query: () => "/auth/me",
            async onQueryStarted(_, { queryFulfilled, dispatch }) {
                try {
                    const result = await queryFulfilled
                    dispatch(LoginUser(result.data.data));

                } catch (error) {
                    console.error(error);
                }
            }
        }),

        updateProfile: builder.mutation({
            query: (data) => ({
                url: "/auth/update-profile",
                method: "PATCH",
                body: data
            }),
            async onQueryStarted(_, { queryFulfilled, getState, dispatch }) {
                try {
                    const result = await queryFulfilled
                    dispatch(LoginUser(result.data.data));
                } catch (error) {
                    console.error(error);
                }
            },
            invalidatesTags: ['User']
        }),

        updateResume: builder.mutation({
            query: (data) => ({
                url: "/auth/update-resume",
                method: "PATCH",
                body: data
            }),
            async onQueryStarted(_, { queryFulfilled, getState, dispatch }) {
                try {
                    const result = await queryFulfilled
                    dispatch(LoginUser(result.data.data));
                } catch (error) {
                    console.error(error);
                }
            },
            invalidatesTags: ['User']
        }),

    })
});

export const {
    useLoginUserMutation,
    useRegisterUserMutation,
    useLoadUserQuery,
    useLazyLoadUserQuery,
    useLogoutUserMutation,
    useUpdateProfileMutation,
    useUpdateResumeMutation
} = authAPI