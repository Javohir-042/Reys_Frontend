import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000/api", }),
    tagTypes: ["User", "Flight"],
    endpoints: (builder) => ({
        getUsers: builder.query({
            query: () => "/users",
            providesTags: ["User"],
        }),
        bookUser: builder.mutation({
            query: (user) => ({
                url: "/users",
                method: "POST",
                body: user,
            }),
            invalidatesTags: ["User"],
        }),
        updateUser: builder.mutation({
            query: (user) => ({
                url: `/users/${user.id}`,
                method: "PATCH",
                body: user,
            }),
            invalidatesTags: ["User"],
        }),
        deleteUser: builder.mutation({
            query: (id) => ({
                url: `/users/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["User"],
        }),

        getFlights: builder.query({
            query: () => "/flights",
            providesTags: ["Flight"],
        }),
        addFlight: builder.mutation({
            query: (flight) => ({
                url: "/flights",
                method: "POST",
                body: flight,
            }),
            invalidatesTags: ["Flight"],
        }),
        updateFlight: builder.mutation({
            query: (flight) => ({
                url: `/flights/${flight.id}`,
                method: "PATCH",
                body: flight,
            }),
            invalidatesTags: ["Flight"],
        }),
        deleteFlight: builder.mutation({
            query: (id) => ({
                url: `/flights/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Flight"],
        }),
    }),
});

export const {
    useGetUsersQuery,
    useBookUserMutation,
    useUpdateUserMutation,
    useDeleteUserMutation,
    useGetFlightsQuery,
    useAddFlightMutation,
    useUpdateFlightMutation,
    useDeleteFlightMutation,
} = api;
