import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Heart, MessageCircle, Share, Plus } from 'lucide-react';

export default function CommunityBoard() {
  const { state, dispatch } = useApp();
  const [newPostContent, setNewPostContent] = useState('');
  const [showNewPost, setShowNewPost] = useState(false);

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;

    const newPost = {
      postId: Date.now(),
      authorId: state.user?.userId || 1,
      content: newPostContent,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: 0
    };

    dispatch({ type: 'ADD_POST', payload: newPost });
    setNewPostContent('');
    setShowNewPost(false);
  };

  const handleLikePost = (postId) => {
    dispatch({ type: 'LIKE_POST', payload: postId });
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Community Discussion Board</h2>
          <button
            onClick={() => setShowNewPost(!showNewPost)}
            className="btn-accent flex items-center gap-2"
          >
            <Plus size={16} />
            New Post
          </button>
        </div>
        <p className="text-text-secondary">
          Connect with the nohejbal community, share strategies, and discuss upcoming events.
        </p>
      </div>

      {showNewPost && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Create New Post</h3>
          <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder="Share your thoughts, ask questions, or announce events..."
            className="input w-full h-24 resize-none mb-4"
          />
          <div className="flex gap-3">
            <button
              onClick={handleCreatePost}
              disabled={!newPostContent.trim()}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Post
            </button>
            <button
              onClick={() => setShowNewPost(false)}
              className="bg-surface hover:bg-border text-text font-medium px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {state.posts.map((post) => (
          <div key={post.postId} className="card p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">
                  {post.authorId === 1 ? 'U' : 'A'}
                </span>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-medium">User {post.authorId}</span>
                  <span className="text-text-secondary text-sm">
                    {formatTime(post.timestamp)}
                  </span>
                </div>
                
                <p className="text-text-secondary mb-4">{post.content}</p>
                
                <div className="flex items-center gap-6">
                  <button
                    onClick={() => handleLikePost(post.postId)}
                    className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors"
                  >
                    <Heart size={16} />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  
                  <button className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors">
                    <MessageCircle size={16} />
                    <span className="text-sm">{post.comments}</span>
                  </button>
                  
                  <button className="flex items-center gap-2 text-text-secondary hover:text-text transition-colors">
                    <Share size={16} />
                    <span className="text-sm">Share</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}