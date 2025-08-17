// /src/components/MessageSubscription.tsx
import { messageType } from '@/lib/utils';
import { gql, useSubscription } from '@apollo/client';

// --- Subscriptions ---
export const MESSAGE_SUBSCRIPTION = gql`
  subscription OnMessageSent($groupId: ID!) {
    messageSent(groupId: $groupId) {
      attachments {
        fileUrl
        fileName
        fileType
      }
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
      content
      createdAt
      type
      sender {
        _id
        id
        username
        profileImageUrl
      }
    }
  }
`;

export const Search_PROGRESS_SUBSCRIPTION = gql`
  subscription SearchProgress {
    searchProgress {
      type
      status
      data {
        ... on User {
          _id
          username
          description
          email
          profileImageUrl
        }
        ... on Group {
          _id
          name
          profilePicture
          description
          leader { _id username email profileImageUrl description}
        }
        ... on Attachment {
          _id
          fileUrl
          fileName
          fileType
          tags
          uploadedAt
        }
        ... on Blog {
          _id
          heading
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
        ... on AiResponseHistory {
          id
          name
          Messages {
            role
            content
            timestamp
          }
        }
        ... on Queries {
          Question
        }
        ... on Message {
          content
          createdAt
          sender {
            _id
            username
            email
            profileImageUrl
          }
        }
      }
    }
  }
`;

export const TYPING_USERS_SUBSCRIPTION = gql`
  subscription TypingUser($groupId: ID!) {
    typingUser(groupId: $groupId)
  }
`;

// --- Typing User Subscription Component ---
export function TypingUserSubscription({ groupId, onTypingUser }: {
  groupId: string,
  onTypingUser: (typingUsers: string[]) => void
}) {
  useSubscription(TYPING_USERS_SUBSCRIPTION, {
    variables: { groupId },
    onData: ({ data }) => {
      console.log("Typing Subscription data:", data);
      if (data?.data?.typingUser) {
        onTypingUser(data.data.typingUser); // array of userIds/usernames
      }
    },
    onError: (error) => {
      console.error("Typing Subscription error:", error);
    }
  });

  return null;
}

// --- Message Subscription Component ---
export default function MessageSubscription({ groupId, onNewMessage }: {
  groupId: string,
  onNewMessage: (newMessage: messageType) => void
}) {
  useSubscription(MESSAGE_SUBSCRIPTION, {
    variables: { groupId },
    onData: ({ data }) => {
      console.log("Message Subscription data:", data);
      if (data?.data?.messageSent) {
        onNewMessage(data.data.messageSent);
      }
    },
    onError: (error) => {
      console.error("Message Subscription error:", error);
    }
  });

  return null;
}

// search progress subscription component
export function SearchProgressSubscription({ onSearchProgress }: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSearchProgress: (progress: any) => void
}) {
  useSubscription(Search_PROGRESS_SUBSCRIPTION, {
    onData: ({ data }) => {
      console.log("Search Progress Subscription data:", data);
      if (data?.data?.searchProgress) {
        onSearchProgress(data.data.searchProgress);
      }
    },
    onError: (error) => {
      console.error("Search Progress Subscription error:", error);
    }
  });

  return null;
}
