import React, { createContext, useState } from 'react';
import { posts as initialPosts } from '../data/posts';

export const PostsContext = createContext();

export const PostsProvider = ({ children }) => {
  const [posts, setPosts] = useState(initialPosts);

  const addPost = (user, avatar, image, caption) => {
    const newPost = {
      id: (posts.length + 1).toString(),
      user,
      avatar,
      image,
      caption,
      likes: 0,
      liked: false,
    };
    setPosts([newPost, ...posts]);
  };

  const toggleLike = (id) => {
    setPosts(posts.map(p => p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes-1 : p.likes+1 } : p));
  };

  return (
    <PostsContext.Provider value={{ posts, addPost, toggleLike }}>
      {children}
    </PostsContext.Provider>
  );
};
