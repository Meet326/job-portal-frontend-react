import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice.js"
import { authAPI } from "../utils/authAPI.js";
import { companyAPI } from "../utils/companyAPI.js";
import { jobAPI } from "../utils/jobAPI.js";
import { applicationAPI } from "../utils/applicationAPI.js";
import { adminAPI } from "../utils/adminAPI.js";

const store = configureStore({
    reducer: {
        authSlice: authSlice,
        [authAPI.reducerPath]: authAPI.reducer,
        [companyAPI.reducerPath]: companyAPI.reducer,
        [jobAPI.reducerPath]: jobAPI.reducer,
        [applicationAPI.reducerPath]: applicationAPI.reducer,
        [adminAPI.reducerPath]: adminAPI.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(authAPI.middleware, companyAPI.middleware, jobAPI.middleware, applicationAPI.middleware, adminAPI.middleware)
})

export default store;