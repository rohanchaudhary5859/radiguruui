# Medigram API Documentation

## Overview
Complete custom API and database implementation for the Medigram social network. All features are fully functional with real backend persistence.

## Base URL
```
https://ruwguwjmkfsqixskzfau.supabase.co/functions/v1/make-server-9051de8e
```

## Authentication

### Sign Up
**POST** `/auth/signup`

Request:
```json
{
  "email": "doctor@example.com",
  "password": "password123",
  "name": "Dr. John Doe",
  "specialization": "Cardiology",
  "hospital": "City General Hospital"
}
```

Response:
```json
{
  "success": true,
  "user": { "id": "...", "email": "..." }
}
```

### Sign In
Uses Supabase Auth SDK
```javascript
await supabase.auth.signInWithPassword({ email, password })
```

### Sign Out
```javascript
await supabase.auth.signOut()
```

## User Management

### Get Current User Profile
**GET** `/users/me`

### Get User By ID
**GET** `/users/:userId`

### Update Profile
**PUT** `/users/me`

Request:
```json
{
  "bio": "Cardiologist with 10+ years experience",
  "hospital": "New Hospital Name",
  "avatar": "https://..."
}
```

### Follow/Unfollow User
**POST** `/users/:targetUserId/follow`

### Check Following Status
**GET** `/users/:targetUserId/following`

### Get User Posts
**GET** `/users/:userId/posts`

### Get Saved Posts
**GET** `/users/me/saved`

## Posts & Reels

### Create Post/Reel
**POST** `/posts`

Request:
```json
{
  "content": "Interesting case study about...",
  "imageUrl": "https://...",
  "type": "post" // or "reel"
}
```

### Get Feed
**GET** `/posts/feed`

Returns all posts (excluding reels) with user data, sorted by date.

### Get Reels
**GET** `/posts/reels`

Returns all reels with user data, sorted by date.

### Like/Unlike Post
**POST** `/posts/:postId/like`

Toggles like status and creates notification.

### Save/Unsave Post
**POST** `/posts/:postId/save`

Toggles save status and manages saved posts list.

### Share Post
**POST** `/posts/:postId/share`

Increments share count and creates notification.

### Comment on Post
**POST** `/posts/:postId/comment`

Request:
```json
{
  "content": "Great insight!"
}
```

### Get Post Comments
**GET** `/posts/:postId/comments`

## Notifications

### Get Notifications
**GET** `/notifications`

Returns all notifications for the current user.

Notification Types:
- `like` - Someone liked your post
- `comment` - Someone commented on your post
- `follow` - Someone followed you
- `share` - Someone shared your post
- `message` - New message received

### Mark Notification as Read
**PUT** `/notifications/:notifId/read`

### Mark All Notifications as Read
**PUT** `/notifications/read-all`

## Stories

### Create Story
**POST** `/stories`

Request:
```json
{
  "imageUrl": "https://..."
}
```

Stories automatically expire after 24 hours.

### Get Active Stories
**GET** `/stories`

Returns all non-expired stories grouped by user.

## Messaging

### Send Message
**POST** `/messages`

Request:
```json
{
  "recipientId": "user_id",
  "content": "Hello!",
  "type": "text" // or "image"
}
```

### Get Conversations
**GET** `/messages/conversations`

Returns all conversations with last message, unread count, and other user data.

### Get Messages in Conversation
**GET** `/messages/conversations/:conversationId`

### Mark Conversation as Read
**PUT** `/messages/conversations/:conversationId/read`

### React to Message
**POST** `/messages/:messageId/react`

Request:
```json
{
  "reaction": "❤️"
}
```

## Search

### Search Everything
**GET** `/search?q=query&type=all`

Search Types:
- `all` - Search users, posts, and tags
- `users` - Search only users
- `posts` - Search only posts
- `tags` - Search only hashtags

### Get Trending Hashtags
**GET** `/search/trending`

Returns popular medical hashtags with post counts.

## Data Structure

### User Object
```json
{
  "id": "unique_id",
  "email": "doctor@example.com",
  "name": "Dr. John Doe",
  "specialization": "Cardiology",
  "hospital": "City General Hospital",
  "avatar": "https://...",
  "bio": "Description",
  "verified": false,
  "followers": 0,
  "following": 0,
  "posts": 0,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Post Object
```json
{
  "id": "post_id",
  "userId": "user_id",
  "user": { /* User Object */ },
  "content": "Post content",
  "imageUrl": "https://...",
  "type": "post", // or "reel"
  "likes": 0,
  "comments": 0,
  "shares": 0,
  "saves": 0,
  "isLiked": false,
  "isSaved": false,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Message Object
```json
{
  "id": "msg_id",
  "conversationId": "conv_id",
  "senderId": "user_id",
  "recipientId": "user_id",
  "sender": { /* User Object */ },
  "content": "Message text",
  "type": "text",
  "read": false,
  "reactions": [
    { "userId": "user_id", "reaction": "❤️" }
  ],
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Notification Object
```json
{
  "id": "notif_id",
  "userId": "user_id",
  "type": "like",
  "fromUser": { /* User Object */ },
  "postId": "post_id",
  "comment": "Optional comment text",
  "message": "Optional message text",
  "read": false,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## Frontend Integration

All API endpoints are integrated through `/utils/api.tsx`:

```javascript
import { authAPI, userAPI, postAPI, notificationAPI, messagingAPI, searchAPI } from './utils/api';

// Examples:
await authAPI.signUp(email, password, name, specialization, hospital);
await userAPI.getMe();
await postAPI.createPost(content, imageUrl, 'post');
await postAPI.likePost(postId);
await messagingAPI.sendMessage(recipientId, content);
await searchAPI.search(query, 'all');
```

## Working Features

✅ **Authentication**
- Sign up with email/password
- Login/logout
- Session persistence

✅ **User Profiles**
- View and edit profile
- Follow/unfollow users
- Followers/following counts

✅ **Posts & Reels**
- Create posts and reels
- Like, comment, share, save
- View feed and reels
- Real-time counts

✅ **Notifications**
- Like notifications
- Comment notifications
- Follow notifications
- Share notifications
- Message notifications
- Mark as read

✅ **Messaging**
- Send/receive messages
- Conversations list
- Unread message counts
- Message reactions
- Real-time updates

✅ **Search**
- Search users by name, specialization, hospital
- Search posts by content
- Trending hashtags
- Filter by type

✅ **Stories**
- Create stories
- View active stories
- Auto-expiration (24 hours)

## Database (KV Store)

All data is stored in Supabase KV store with the following keys:

- `user:{userId}` - User profiles
- `post:{postId}` - Posts and reels
- `comment:{commentId}` - Comments
- `notification:{notifId}` - Notifications
- `story:{storyId}` - Stories
- `message:{messageId}` - Messages
- `conversation:{conversationId}` - Conversation metadata
- `like:{userId}:{postId}` - Like status
- `save:{userId}:{postId}` - Save status
- `follow:{userId}:{targetUserId}` - Follow status
- `user:{userId}:posts` - User's post IDs
- `user:{userId}:saved` - User's saved post IDs
- `user:{userId}:notifications` - User's notification IDs
- `conversation:{conversationId}:messages` - Conversation message IDs
- `conversation:{conversationId}:unread:{userId}` - Unread count

## Notes

- All API calls require authentication (except signup)
- Authorization token is passed via Bearer token in Authorization header
- All timestamps are in ISO 8601 format
- All IDs are generated server-side
- Error responses include descriptive error messages
- All features have real-time updates through state management
