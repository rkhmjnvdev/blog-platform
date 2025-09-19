const POSTS_KEY = 'blog_posts';

// Get all posts from localStorage
const getPosts = () => {
  const postsJSON = localStorage.getItem(POSTS_KEY);
  return postsJSON ? JSON.parse(postsJSON) : [];
};

// Save posts to localStorage
const savePosts = (posts) => {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
};

// Get a single post by id
const getPostById = (id) => {
  const posts = getPosts();
  return posts.find(post => post.id === id);
};

// Add a new post
const addPost = (post) => {
  const posts = getPosts();
  const newPost = {
    ...post,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  };
  posts.unshift(newPost);
  savePosts(posts);
  return newPost;
};

// Update an existing post
const updatePost = (id, updatedPost) => {
  const posts = getPosts();
  const index = posts.findIndex(post => post.id === id);
  if (index !== -1) {
    posts[index] = { ...posts[index], ...updatedPost };
    savePosts(posts);
    return posts[index];
  }
  return null;
};

// Delete a post
const deletePost = (id) => {
  const posts = getPosts();
  const filteredPosts = posts.filter(post => post.id !== id);
  savePosts(filteredPosts);
  return filteredPosts;
};

export default {
  getPosts,
  getPostById,
  addPost,
  updatePost,
  deletePost
};