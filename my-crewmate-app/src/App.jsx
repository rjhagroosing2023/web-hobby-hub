import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PostGallery from './PostGallery'; // Renamed from CrewmateGallery
import CreatePostForm from './components/CreatePostForm'; // Renamed from CreateCrewmateForm
import PostDetail from './components/PostDetail'; // Renamed from CrewmateDetail
import UpdatePostForm from './components/UpdatePostForm'; // Updated import
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navigation Links */}
        <nav>
          <Link to="/">Home</Link>
          <Link to="/create">Create a Post</Link>
          
        </nav>

        {/* Application Routes */}
        <Routes>
          <Route path="/" element={<PostGallery />} />
          <Route path="/create" element={<CreatePostForm />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/edit/:id" element={<UpdatePostForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

