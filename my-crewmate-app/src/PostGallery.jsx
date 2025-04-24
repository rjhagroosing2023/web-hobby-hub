// PostGallery.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPosts } from './api'; // Ensure this is the correct path to your api.js file

const PostGallery = () => {
  const [originalPosts, setOriginalPosts] = useState([]);
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({
    key: 'created_at',
    direction: 'desc',
  });
  const navigate = useNavigate();

  // Fetch posts on component mount
  useEffect(() => {
    fetchPosts();
  }, []);

  // Sort posts whenever the sortConfig or originalPosts change
  useEffect(() => {
    sortPosts();
  }, [sortConfig, originalPosts]);

  // Search filter posts whenever the searchTerm or originalPosts change
  useEffect(() => {
    const filteredPosts = searchTerm
      ? originalPosts.filter((post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : originalPosts;

    setPosts(filteredPosts);
  }, [searchTerm, originalPosts]);

  // Function to fetch posts from your API
  const fetchPosts = async () => {
    try {
      const data = await getPosts();
      setOriginalPosts(data); // Keep the original posts state
      setPosts(data); // Set posts state for display
    } catch (error) {
      console.error('Error fetching posts:', error.message);
    }
  };

  // Function to sort posts based on sortConfig
  const sortPosts = () => {
    let sortedPosts = [...originalPosts];
    sortedPosts.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
    setPosts(sortedPosts);
  };

  // Function to handle the sort configuration change
  const toggleSort = (key) => {
    setSortConfig((currentSortConfig) => ({
      key,
      direction:
        currentSortConfig.key === key && currentSortConfig.direction === 'asc'
          ? 'desc'
          : 'asc',
    }));
  };

  // Function to navigate to post detail when a post is clicked
  const handlePostClick = (id) => {
    navigate(`/post/${id}`);
  };

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by title..."
      />

      <button onClick={() => toggleSort('created_at')}>
        Sort by Created Time {sortConfig.key === 'created_at' && (sortConfig.direction === 'asc' ? '(Oldest First)' : '(Newest First)')}
      </button>

      <button onClick={() => toggleSort('upvotes')}>
        Sort by Upvotes {sortConfig.key === 'upvotes' && (sortConfig.direction === 'asc' ? '(Least First)' : '(Most First)')}
      </button>

      {posts.length > 0 ? (
        <ul>
          {posts.map((post) => (
            <li key={post.id} onClick={() => handlePostClick(post.id)}>
              <h2>{post.title}</h2>
              <p>Created: {new Date(post.created_at).toLocaleDateString()}</p>
              <p>Upvotes: {post.upvotes}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No posts found.</p>
      )}
    </div>
  );
};

export default PostGallery;
