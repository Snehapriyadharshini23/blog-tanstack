const API_URL = "https://jsonplaceholder.typicode.com/posts";
const LOCAL_KEY = "localBlogs";
const DELETED_KEY = "deletedApiBlogs";

/* Fetch all blogs (API + Local) */
export const fetchPosts = async () => {
  const res = await fetch(API_URL);
  const apiPosts = await res.json();

  const localPosts = JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
  const deletedIds = JSON.parse(localStorage.getItem(DELETED_KEY)) || [];

  // Filter out soft-deleted API blogs
  const filteredApiPosts = apiPosts
    .slice(0, 12)
    .filter(post => !deletedIds.includes(post.id));

  return [...localPosts, ...filteredApiPosts];
};

/* Fetch single blog */
export const fetchPostById = async (id) => {
  const localPosts = JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
  const localPost = localPosts.find(p => p.id === id);

  if (localPost) return localPost;

  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
};

/* Create blog (local) */
export const createPost = async (post) => {
  const localPosts = JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
  const newPost = { ...post, id: Date.now(), isLocal: true };

  localStorage.setItem(LOCAL_KEY, JSON.stringify([newPost, ...localPosts]));
  return newPost;
};

/* Delete blog (soft or hard) */
export const deletePost = async (post) => {
  // HARD DELETE (local blogs)
  if (post.isLocal) {
    const localPosts = JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
    const updated = localPosts.filter(p => p.id !== post.id);
    localStorage.setItem(LOCAL_KEY, JSON.stringify(updated));
    return post.id;
  }

  // SOFT DELETE (API blogs)
  const deletedIds = JSON.parse(localStorage.getItem(DELETED_KEY)) || [];
  localStorage.setItem(
    DELETED_KEY,
    JSON.stringify([...deletedIds, post.id])
  );

  return post.id;
};
