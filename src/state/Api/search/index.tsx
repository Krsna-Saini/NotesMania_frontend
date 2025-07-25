import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const Backend_url = process.env.NEXT_PUBLIC_BACKEND_URL;

export const graphqlSearchApi = createApi({
    reducerPath: 'graphqlSearchApi',
    baseQuery: fetchBaseQuery({
        baseUrl: `${Backend_url}/graphql`,
        prepareHeaders: (headers) => {
            headers.set('Content-Type', 'application/json');
            return headers;
        },
    }),
    endpoints: (builder) => ({
        globalSearch: builder.query<void,{searchTerm:string,userId:string}>({
            query: ({searchTerm,userId}) => ({
                url: "",
                method: "POST",
                body: {
                    query: `
                    query search($query: String!, $userId: ID!) {
                        search(query: $query, userId: $userId) 
                    }
                    `,
                    variables: { query: searchTerm, userId }
                }
            })

        }),
    })
});

export const {
    useLazyGlobalSearchQuery
} = graphqlSearchApi;
