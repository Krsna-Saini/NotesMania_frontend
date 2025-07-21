// services/blogApi.ts
import { Iblog } from '@/lib/utils';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

interface getBlogs {
  data: {
    getBlogs: {
      blogs: [Iblog],
      totalBlogs: number,
      totalPages: number,
      currentPage: number,
      topViewed: [Iblog],
      topVisited: [Iblog]
    }
  }
}
interface getBlogsByUser {
  data: {
    getBlogsByUser: [Iblog]
  }
}

const Backend_url = process.env.NEXT_PUBLIC_BACKEND_URL
export const graphqlBlogApi = createApi({
  reducerPath: 'graphqlBlogApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${Backend_url}/graphql`,
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // 1. Get All Blogs
    getBlogs: builder.query<getBlogs, { page: number, query: string }>({
      query: ({ page, query }) => ({
        url: '',
        method: 'POST',
        body: {
          query: `
        query GetBlogs($page: Int, $query: String) {
          getBlogs(page: $page, query: $query) {
                blogs {
                  _id
                  heading
                  tags
                  content
                  creator {
                    _id
                    username
                    email
                    profileImageUrl
                  }
                  coverImage {
                    fileUrl
                  }
                  externalLinks {
                    link
                    linkTitle
                  }
                  visitors {
                    user {
                      _id
                    }
                    visitedAt
                  }
                  views {
                    user {
                      _id
                    }
                    viewedAt
                  }
                  createdAt
                }
                currentPage
                totalPages
                totalBlogs
        
                topViewed {
                  _id
                  heading
                  tags
                  content
                  creator {
                    _id
                    username
                    email
                    profileImageUrl
                  }
                  coverImage {
                    fileUrl
                  }
                  externalLinks {
                    link
                    linkTitle
                  }
                  visitors {
                    user {
                      _id
                    }
                    visitedAt
                  }
                  views {
                    user {
                      _id
                    }
                    viewedAt
                  }
                  createdAt
                }
        
                topVisited {
                   _id
                  heading
                  tags
                  content
                  creator {
                    _id
                    username
                    email
                    profileImageUrl
                  }
                  coverImage {
                    fileUrl
                  }
                  externalLinks {
                    link
                    linkTitle
                  }
                  visitors {
                    user {
                      _id
                    }
                    visitedAt
                  }
                  views {
                    user {
                      _id
                    }
                    viewedAt
                  }
                  createdAt
                }
              }
            }
          `,
          variables: {
            page,
            query
          }
        }
      })
    }),

    // 2. Get Blogs by User
    getBlogsByUser: builder.query<getBlogsByUser, string>({
      query: (userId: string) => ({
        url: '',
        method: 'POST',
        body: {
          query: `
            query GetBlogsByUser($userId: ID!) {
              getBlogsByUser(userId: $userId) {
                _id
                heading
                tags
                content
                creator {
                  _id
                  username
                  email
                  profileImageUrl
                }
                coverImage {
                  fileUrl
                }
                externalLinks{
                    link,
                    linkTitle
                }
                visitors {
                  user {
                    _id
                  }
                  visitedAt
                }
                views {
                  user {
                    _id
                  }
                  viewedAt
                }
                createdAt
              }
            }
          `,
          variables: { userId },
        },
      }),
    }),
    // 3. Get blog by Id
    getBlogsById: builder.query({
      query: (blogId: string) => ({
        url: '',
        method: 'POST',
        body: {
          query: `
            query GetBlogsById($blogId: ID!) {
              getBlogById(blogId: $blogId) {
                _id
                heading
                tags
                content
                creator {
                  _id
                  username
                  email
                  profileImageUrl
                }
                coverImage {
                  fileUrl
                }
                externalLinks{
                    link,
                    linkTitle
                }
                visitors {
                  user {
                    _id
                    username
                    email 
                    profileImageUrl
                  }
                  visitedAt
                }
                views {
                  user {
                    _id
                    username
                    email 
                    profileImageUrl
                  }
                  viewedAt
                }
                createdAt
              }
            }
          `,
          variables: { blogId },
        },
      }),
    }),
    // 4. Create Blog
    createBlog: builder.mutation({
      query: (body) => ({
        url: '',
        method: 'POST',
        body: {
          query: `
            mutation CreateBlog($creator: ID!, $coverImage: ID!, $tags: [String], $heading: String!, $content: String!, $externalLinks: [ExternalLinkInput]) {
              createBlog(creator: $creator, coverImage: $coverImage, tags: $tags, heading: $heading, content: $content, externalLinks: $externalLinks) {
                _id
                heading
              }
            }
          `,
          variables: body,
        },
      }),
    }),

    // 5. Handle Visitor
    handleVisitor: builder.mutation({
      query: ({ visitor, blogId }) => ({
        url: '',
        method: 'POST',
        body: {
          query: `
            mutation HandleVisitor($visitor: ID!, $blogId: ID!) {
              handleVisitor(visitor: $visitor, blogId: $blogId) {
                _id
                visitors {
                  user {
                    _id
                  }
                  visitedAt
                }
              }
            }
          `,
          variables: { visitor, blogId },
        },
      }),
    }),

    // 6. Delete Blog
    handleDeleteBlog: builder.mutation({
      query: (blogId: string) => ({
        url: '',
        method: 'POST',
        body: {
          query: `
            mutation DeleteBlog($blogId: ID!) {
              handleDeleteBlog(blogId: $blogId) {
                message
              }
            }
          `,
          variables: { blogId },
        },
      }),
    }),
  }),
});

export const {
  useGetBlogsByIdQuery,
  useGetBlogsQuery,
  useGetBlogsByUserQuery,
  useCreateBlogMutation,
  useHandleVisitorMutation,
  useHandleDeleteBlogMutation,
} = graphqlBlogApi;
