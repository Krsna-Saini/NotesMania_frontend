import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { AttachmentType, groupType, messageType } from '@/lib/utils';
interface GetAttachments {
  data: {
    getAttachments: AttachmentType[]
  }
  errors?: [
    {
      message: string
    }
  ]
}
interface searchGroups {
  data: {
    searchGroups: groupType[]
  }
  errors?: [
    {
      message: string
    }
  ]
}
interface getChatById {
  data: {
    listMessages: {
      messages: messageType[]
      hasMore:boolean
    }
  }
  errors?: [
    {
      message: string
    }
  ]
}
export interface Group {
  _id: string;
  name: string;
  description: string;
  profilePicture: string | null;
  updatedAt: string;
}

export interface UserGroup {
  group: Group;
}

export interface GetUserResponse {
  data: {
    getUser: {
      groups: UserGroup[];
    };
  };
}
export interface GetGroupDataById {
  data: {
    getGroup: groupType
  };
}

const Backend_url = process.env.NEXT_PUBLIC_BACKEND_URL

export const graphqlGroupApi = createApi({
  reducerPath: 'graphqlGroupApi',
  tagTypes: ['Group', 'Attachments'], // Add this line
  baseQuery: fetchBaseQuery({
    baseUrl: `${Backend_url}/graphql`,
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    createGroup: builder.mutation({
      query: ({ name, leader }) => ({
        url: "",
        method: "POST",
        body: {
          query: `
            mutation createGroup($name:String!,$leader:String!){
              createGroup(name:$name,leader:$leader){
                name
              }
            }
          `,
          variables: {
            leader,
            name
          }
        }
      }),
      invalidatesTags: [{ type: 'Group', id: 'LIST' }],
    }),
    getGroupsByUserID: builder.query<GetUserResponse, { id: string }>({
      query: ({ id }) => ({
        url: "",
        method: 'POST',
        body: {
          query: `
                query getUser($id: String!) {
                   getUser(id: $id) {
                     groups {
                       group {
                         _id
                         name
                         description
                         profilePicture
                         updatedAt
                       }
                     }
                   }
                 }
               `,
          variables: { id }
        },
      }),
      providesTags: (result) =>
        result
          ? [{ type: 'Group', id: 'LIST' }]
          : [],
    }),
    getGroupById: builder.query<GetGroupDataById,{groupId:string}>({
      query: ({groupId}) => ({
        url: '',
        method: 'POST',
        body: {
          query: `
            query {
              getGroup(groupId:"${groupId}")  {_id name description leader { _id username email profileImageUrl description} members { member { _id username email profileImageUrl description} joinedAt status } links{ link _id} inviteRequests {user {username email _id profilePicture} status invitedAt} createdAt }
            }
          `,
        },
      }),
      // Add this line
    }),
    addMember: builder.mutation({
      query: ({ groupId, userId }) => ({
        url: "",
        method: "POST",
        body: {
          query: `
            mutation AddMember($input: IAddMemberInput!) {
              addMember(input: $input) {
                _id
                name
                members {
                  member {
                    _id
                    username
                  }
                  status
                  joinedAt
                }
              }
            }
          `,
          variables: {
            input: {
              groupId,
              userId,
            },
          },
        },
      }),
    }),
    searchGroups: builder.mutation<searchGroups, { groupName: string }>({
      query: ({ groupName }) => ({
        url: "",
        method: "POST",
        body: {
          query: `
            mutation searchGroups($groupName:String!){
              searchGroups(groupName:$groupName){
                name 
                profilePicture 
                description 
                _id
              }
            }
          `,
          variables: {
            groupName
          }
        }
      })
    }),
    inviteRequest: builder.mutation({
      query: ({ groupId, userId }) => ({
        url: "",
        method: "POST",
        body: {
          query: `
            mutation handleInviteRequest($groupId:String!,$userId:String!){
              handleInviteRequest(groupId:$groupId,userId:$userId)
            }
          `,
          variables: {
            groupId,
            userId
          }
        }
      })
    }),
    acceptInviteRequest: builder.mutation({
      query: ({ groupId, userId }) => ({
        url: "",
        method: "POST",
        body: {
          query: `
        mutation acceptInviteRequest($groupId: String!, $userId: String!) {
          acceptInviteRequest(groupId: $groupId, userId: $userId)
        }
      `,
          variables: {
            groupId,
            userId,
          },
        },
      }),
    }),
    rejectInviteRequest: builder.mutation({
      query: ({ groupId, userId }) => ({
        url: "",
        method: "POST",
        body: {
          query: `
        mutation rejectInviteRequest($groupId: String!, $userId: String!) {
          rejectInviteRequest(groupId: $groupId, userId: $userId)
        }
      `,
          variables: {
            groupId,
            userId,
          },
        },
      }),
    }),
    promoteAdmin: builder.mutation({
      query: ({ groupId, userId }) => ({
        url: "",
        method: "POST",
        body: {
          query: `
            mutation PromoteAdmin($groupId: String!, $userId: String!) {
              promoteAdmin(groupId: $groupId, userId: $userId) {
                id
              }
            }
          `,
          variables: {
            groupId,
            userId,
          },
        },
      }),
    }),
    demoteAdmin: builder.mutation({
      query: ({ groupId, userId }) => ({
        url: "",
        method: "POST",
        body: {
          query: `
            mutation DemoteAdmin($groupId: String!, $userId: String!) {
              demoteAdmin(groupId: $groupId, userId: $userId) {
                id
              }
            }
          `,
          variables: {
            groupId,
            userId,
          },
        },
      }),
    }),
    removeMember: builder.mutation({
      query: ({ groupId, userId }) => ({
        url: "",
        method: "POST",
        body: {
          query: `
            mutation RemoveMember($groupId: String!, $userId: String!) {
              removeMember(groupId: $groupId, userId: $userId) {
                id
                members {
                  member {
                    id
                    username
                  }
                }
              }
            }
          `,
          variables: {
            groupId,
            userId,
          },
        },
      }),
    }),
   getMessagesById: builder.query<getChatById, { groupId: string; cursor?: string; limit?: number }>({
      query: ({ groupId, cursor, limit = 20 }) => {
        const cursorPart = cursor ? `cursor: "${cursor}",` : '';
        return {
          url: '',
          method: 'POST',
          body: {
            query: `
              query {
                listMessages(groupId: "${groupId}", ${cursorPart} limit: ${limit}) {
                  messages {
                      _id
                      content
                      createdAt
                      type
                      ReplyOf {
                        _id
                        content
                        type
                        createdAt
                        sender {
                          _id
                          username
                          profileImageUrl
                        }
                      }
                      attachments {
                        fileUrl
                        fileName
                        fileType
                        uploadedAt
                      }
                      sender{
                        _id
                        username
                        email
                        profileImageUrl
                      }
                  }
                  hasMore
                }
              }
            `,
        },
      }
    }
      }),
    getAttachments: builder.query<GetAttachments, { groupId: string }>({
      query: ({ groupId }) => ({
        url: '',
        method: 'POST',
        body: JSON.stringify({
          query: `
          mutation GetAttachments($groupId: ID!) {
            getAttachments(groupId: $groupId) {
            fileUrl
            fileName
            fileType
            uploadedAt
            }
          }
          `,
          variables: { groupId }
        })
      }),
      providesTags: (result, error, { groupId }) =>
        result ? [{ type: 'Group', id: groupId }] : [],
    }),
    sendMessage: builder.mutation({
      query: ({ senderId, groupId, content, type, attachments,ReplyOf }) => ({
        url: '',
        method: 'POST',
        body: {
          query: `
          mutation {
            sendMessage(senderId:"${senderId}",ReplyOf: ${ReplyOf ? `"${ReplyOf}"` : null}, groupId:"${groupId}", content:"${content}", type:"${type}", attachments:"${attachments}") {
            _id content type createdAt
            }
          }
          `,
        },
      }),

      invalidatesTags: (result, error, arg) => [
        { type: 'Group', id: arg.groupId }
      ],
    }),
  }),
});

export const {
  useCreateGroupMutation,
  useGetGroupsByUserIDQuery,
  useGetGroupByIdQuery,
  useSendMessageMutation,
  useGetAttachmentsQuery,
  useGetMessagesByIdQuery,
  useAddMemberMutation,
  useDemoteAdminMutation,
  usePromoteAdminMutation,
  useRemoveMemberMutation,
  useSearchGroupsMutation,
  useInviteRequestMutation,
  useRejectInviteRequestMutation,
  useAcceptInviteRequestMutation
} = graphqlGroupApi;
