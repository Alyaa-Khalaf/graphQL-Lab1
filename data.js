export let users = [
    {
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com"
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane.smith@example.com"
    }
];
export let posts = [
    {
        id: 1,
        title: "GraphQL Introduction",
        content: "GraphQL is a query language for APIs and a runtime for executing those queries with your existing data.",
        authorId: 1
    },
    {
        id: 2,
        title: "Apollo Server Basics",
        content: "Apollo Server is a community-driven, open-source GraphQL server that works with any GraphQL schema.",
        authorId: 2
    },
    {
        id: 3,
        title: "Advanced GraphQL Features",
        content: "Explore advanced features of GraphQL, including subscriptions and custom scalars.",
        authorId: 1
    }
];

export let comments = [
    {
        id: 1,
        content: "Great introduction to GraphQL!",
        postId: 1,
        authorId: 2
    },
    {
        id: 2,
        content: "Very helpful, thanks!",
        postId: 1,
        authorId: 1
    },
    {
        id: 3,
        content: "Looking forward to more advanced topics.",
        postId: 3,
        authorId: 2
    }
];