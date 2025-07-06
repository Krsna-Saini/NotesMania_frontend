import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const Backend_url = process.env.NEXT_PUBLIC_BACKEND_URL

export const graphqlQueryApi = createApi({
    reducerPath: 'graphqlQueryApi',
    baseQuery: fetchBaseQuery({
        baseUrl: `${Backend_url}/graphql`,
        prepareHeaders: (headers) => {
            headers.set('Content-Type', 'application/json');
            return headers;
        },
    }),
    endpoints: (builder) => ({
        getQueries: builder.query({
            query: () => ({
                url: "",
                body: {
                    query: `
                    {getQueries{Question User{_id username profileImageUrl email}}}
                `
                }
            })
        }),
        createQuery: builder.mutation({
            query: ({ userId, Question }) => ({
                url: "",
                method: "POST",
                body: {
                    query: `
                        mutation {
                            CreateQuery(userId: "${userId}", Question: "${Question}") {
                                Question
                                User {
                                    _id
                                    username
                                    profileImageUrl
                                    email
                                }
                            }
                        }
                    `
                }
            })
        })
    }),

});

export const {
    useCreateQueryMutation,
    useGetQueriesQuery
} = graphqlQueryApi;
