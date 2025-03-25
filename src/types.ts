export interface Comments {
    username: string;
    comment: string;
    date: string;
}

export interface Blog {
    id?: string;
    title: string;
    userId: string;
    author: string;
    datePublished: string;
    category: string;
    content: string;
    tags: string[];
    comments: Comments[];
    likes: number;
}

// export type NewBlog = Omit<Blog, "id">;

export interface SocialLinks {
    twitter: string;
    facebook: string;
    instagram: string;
}

export interface User {
    id: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    username: string;
    // age: number;
    // gender: string;
    bio: string;
    profilePicture: string;
    socialLinks: SocialLinks;
    totalPosts: number;
    followers: number;
    following: number;
    subscriptionPlan: string;
    lastLogin: string;
}
