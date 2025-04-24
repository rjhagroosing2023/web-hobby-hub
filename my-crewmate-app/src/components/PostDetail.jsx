import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPost, getComments, deletePost, incrementUpvotes, addComment } from '../api';

const PostDetail = () => {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchPostAndComments();
  }, [id]);

  async function fetchPostAndComments() {
    try {
      const postData = await getPost(id);
      if (postData) {
        setPost(postData);
        const commentsData = await getComments(id);
        setComments(commentsData);
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Error fetching post details:', error.message);
    }
  }

  const handleUpvote = async () => {
    try {
      await incrementUpvotes(id);
      fetchPostAndComments();  // Refresh post to reflect the new upvotes count
    } catch (error) {
      console.error('Error upvoting the post:', error.message);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePost(id);
        navigate('/');
      } catch (error) {
        console.error('Error deleting post:', error.message);
      }
    }
  };

  const handleEdit = () => {
    navigate(`/edit/${id}`);
  };

  const handleAddComment = async () => {
    if (newComment.trim()) {
      try {
        const commentToAdd = {
          post_id: id,
          content: newComment,
        };
        const result = await addComment(commentToAdd);
    
        // Optimistically update the UI without waiting for the result
        setComments([...comments, commentToAdd]);
        setNewComment('');
  
        if (!result) {
          // If there's no result, that means the comment wasn't added successfully
          // You can fetch the comments again to make sure the UI is in sync with the backend
          console.error('The comment was not added successfully. Refreshing comments.');
          fetchPostAndComments();
        }
      } catch (error) {
        // If there's an error during the API call, we log it
        console.error('Error adding comment:', error.message);
        // Optionally, refresh the comments to ensure they are in sync
        fetchPostAndComments();
      }
    }
  };  
  
  if (!post) return <div>Loading...</div>;

  return (
    <div className="post-detail-container">
      <h1>{post.title}</h1>
      {post.image_url && <img src={post.image_url} alt={post.title} />}
      <p>{post.content}</p>
      <p>Created at: {post.created_at ? new Date(post.created_at).toLocaleString() : 'Loading date...'}</p>
      <p>Upvotes: {post.upvotes}</p>
      <button onClick={handleUpvote}>Upvote</button>
      <button onClick={handleEdit}>Edit Post</button>
      <button onClick={handleDelete}>Delete Post</button>

      <div>
        <h3>Comments:</h3>
        {comments.length > 0 ? (
          comments.map((comment) => (
            <div key={comment.id}>
              <p>{comment.content}</p>
            </div>
          ))
        ) : (
          <p>No comments yet.</p>
        )}
        <div>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
          />
          <button onClick={handleAddComment}>Submit Comment</button>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
