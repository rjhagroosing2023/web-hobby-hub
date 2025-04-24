import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addPost } from '../api';

const CreatePostForm = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newPost = await addPost({ title, content, image_url: imageUrl });
      console.log('New post data:', newPost); // Check what you're getting back
  
      if (newPost) {
        // If the new post has been created, redirect to the homepage
        navigate('/');
      } else {
        // Handle the case where the post is created but no data is returned
        console.error('Post created, but no object was returned');
        // Optionally navigate to home even if no object is returned
        navigate('/');
      }
    } catch (error) {
      console.error('Error creating post:', error.message);
      // Set an error state here to inform the user or show a message
    }
  };
    

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Title:
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>
      <label>
        Content:
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </label>
      <label>
        Image URL:
        <input
          type="text"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
      </label>
      <button type="submit">Create Post</button>
    </form>
  );
};

export default CreatePostForm;
