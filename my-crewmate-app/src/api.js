// api.js
import { supabase } from './supabaseclient';

// Add a post
export const addPost = async ({ title, content, image_url }) => {
  const { data, error } = await supabase
    .from('posts')
    .insert([
      { title, content, image_url }
    ])
    .single();

  if (error) {
    console.error('Error creating post:', error);
    throw error;
  }

  return data;
};


// Function to get all posts
export const getPosts = async () => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }
  return data;
};

// Function to get a single post
export const getPost = async (id) => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('id', id)
    .single();
  if (error) {
    console.error('Error fetching post:', error);
    throw error;
  }
  return data;
};

// Function to update a post
export const updatePost = async (id, updatedAttributes) => {
  const response = await supabase
    .from('posts')
    .update(updatedAttributes)
    .eq('id', id);

  // Check if response.data is present and not null
  if (response.error) {
    console.error('Error updating post:', response.error);
    throw response.error;
  }

  return response.data; // This may be null if no rows are returned from the query
};


// Function to delete a post
export const deletePost = async (id) => {
  const { data, error } = await supabase
    .from('posts')
    .delete()
    .eq('id', id);
  if (error) {
    console.error('Error deleting post:', error);
    throw error;
  }
  return data;
};

// Function to add a comment to a post
export const addComment = async (comment) => {
  const { data, error } = await supabase
    .from('comments')
    .insert([comment])
    .single();

  console.log('insert response:', data, error); // Add this line to log the response

  if (error) {
    console.error('Error adding comment:', error.message);
    throw error;
  }

  return data;
};

// Function to get comments for a post
export const getComments = async (post_id) => {
  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .eq('post_id', post_id)
    .order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching comments:', error);
    throw error;
  }
  return data;
};

// Function to increment upvotes for a post
export const incrementUpvotes = async (id) => {
  const { data, error } = await supabase
    .rpc('increment_upvote', { post_id: id });
  if (error) {
    console.error('Error incrementing upvotes:', error);
    throw error;
  }
  return data;
};