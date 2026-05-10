export const typeDefs = `#graphql

  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post]
  }

  type Post {
    id: ID!
    title: String!
    body: String!
    user: User
    comments: [Comment]
  }

  type Comment {
    id: ID!
    text: String!
    user: User
    post: Post
  }

  type Query {
    getAllUsers: [User]
    getUserById(id: ID!): User

    getAllPosts: [Post]
    getPostById(id: ID!): Post

    getAllComments: [Comment]
    getCommentById(id: ID!): Comment

    getPostsByUser(userId: ID!): [Post]
    getCommentsByPost(postId: ID!): [Comment]
  }

  type Mutation {
    addUser(name: String!, email: String!): User
    updateUser(id: ID!, name: String, email: String): User
    deleteUser(id: ID!): String

    addPost(title: String!, body: String!, userId: ID!): Post
    updatePost(id: ID!, title: String, body: String): Post
    deletePost(id: ID!): String

    addComment(text: String!, postId: ID!, userId: ID!): Comment
    updateComment(id: ID!, text: String!): Comment
    deleteComment(id: ID!): String
  }
`;