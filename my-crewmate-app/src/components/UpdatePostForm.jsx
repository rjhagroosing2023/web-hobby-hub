import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPost, updatePost } from '../api';

const UpdatePostForm = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await getPost(id);
        if (data) {
          setTitle(data.title);
          setContent(data.content);
          setImageUrl(data.image_url || '');
        } else {
          setError('Post not found');
        }
      } catch (error) {
        console.error('Error fetching post:', error.message);
        setError(error.message);
      }
    };

    fetchPost();
  }, [id]);

  useEffect(() => {
    if (shouldRedirect) {
      navigate(`/post/${id}`);
    }
  }, [shouldRedirect, id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const updatedAttributes = {
        title,
        content,
        image_url: imageUrl,
      };
  
      // Call the updatePost and handle the result
      const updatedPost = await updatePost(id, updatedAttributes);
  
      // Check if updatedPost is not null
      if (updatedPost) {
        // Redirect to the post detail page if update is successful
        navigate(`/post/${id}`);
      } else {
        // Handle the case where updatedPost might be null
        console.error('Update succeeded but no data was returned.');
        navigate(`/post/${id}`);
      }
    } catch (error) {
      console.error('Error updating post:', error.message);
      setError(error.message);
    }
  };  
  
  return (
    <div>
      <h2>Update Post</h2>
      {error && <p className="error">Error: {error}</p>}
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
        <button type="submit">Update Post</button>
      </form>
    </div>
  );
};

export default UpdatePostForm;
