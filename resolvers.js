import { users, posts, comments } from "./data.js";

export const resolvers = {
  Query: {
    getAllUsers: () => users,
    getUserById: (_, { id }) => users.find((u) => u.id === id),

    getAllPosts: () => posts,
    getPostById: (_, { id }) => posts.find((p) => p.id === id),

    getAllComments: () => comments,
    getCommentById: (_, { id }) => comments.find((c) => c.id === id),

    getPostsByUser: (_, { userId }) => posts.filter((p) => p.userId === userId),
    getCommentsByPost: (_, { postId }) => comments.filter((c) => c.postId === postId),
  },

  User: {
    posts: (parent) => posts.filter((p) => p.userId === parent.id),
  },

  Post: {
    user: (parent) => users.find((u) => u.id === parent.userId),
    comments: (parent) => comments.filter((c) => c.postId === parent.id),
  },

  Comment: {
    user: (parent) => users.find((u) => u.id === parent.userId),
    post: (parent) => posts.find((p) => p.id === parent.postId),
  },

  Mutation: {
    addUser: (_, { name, email }) => {
      const newUser = { id: String(users.length + 1), name, email };
      users.push(newUser);
      return newUser;
    },
    updateUser: (_, { id, name, email }) => {
      const user = users.find((u) => u.id === id);
      if (!user) throw new Error("User not found");
      if (name) user.name = name;
      if (email) user.email = email;
      return user;
    },
    deleteUser: (_, { id }) => {
      const index = users.findIndex((u) => u.id === id);
      if (index === -1) throw new Error("User not found");
      users.splice(index, 1);
      return `User ${id} deleted successfully`;
    },

    addPost: (_, { title, body, userId }) => {
      const newPost = { id: String(posts.length + 1), title, body, userId };
      posts.push(newPost);
      return newPost;
    },
    updatePost: (_, { id, title, body }) => {
      const post = posts.find((p) => p.id === id);
      if (!post) throw new Error("Post not found");
      if (title) post.title = title;
      if (body) post.body = body;
      return post;
    },
    deletePost: (_, { id }) => {
      const index = posts.findIndex((p) => p.id === id);
      if (index === -1) throw new Error("Post not found");
      posts.splice(index, 1);
      return `Post ${id} deleted successfully`;
    },

    addComment: (_, { text, postId, userId }) => {
      const newComment = { id: String(comments.length + 1), text, postId, userId };
      comments.push(newComment);
      return newComment;
    },
    updateComment: (_, { id, text }) => {
      const comment = comments.find((c) => c.id === id);
      if (!comment) throw new Error("Comment not found");
      comment.text = text;
      return comment;
    },
    deleteComment: (_, { id }) => {
      const index = comments.findIndex((c) => c.id === id);
      if (index === -1) throw new Error("Comment not found");
      comments.splice(index, 1);
      return `Comment ${id} deleted successfully`;
    },
  },
};