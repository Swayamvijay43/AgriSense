import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Send, Heart, MessageCircle } from 'lucide-react';

const Community = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [commentTexts, setCommentTexts] = useState({});

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/community');
      setPosts(response.data);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePost = async (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    try {
      setSubmitting(true);
      const response = await axios.post('/api/community', { content: newPost });
      setPosts([response.data, ...posts]);
      setNewPost('');
    } catch (error) {
      console.error('Failed to create post:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      const response = await axios.post(`/api/community/${postId}/like`);
      setPosts(posts.map(post => post._id === postId ? response.data : post));
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  };

  const handleComment = async (postId) => {
    const content = commentTexts[postId];
    if (!content || !content.trim()) return;

    try {
      const response = await axios.post(`/api/community/${postId}/comment`, { content });
      setPosts(posts.map(post => post._id === postId ? response.data : post));
      setCommentTexts({ ...commentTexts, [postId]: '' });
    } catch (error) {
      console.error('Failed to add comment:', error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="status-pill">Community pulse</span>
        <h1 className="mt-4 text-4xl font-extrabold text-slate-900">Community Feed</h1>
        <p className="section-copy">Share your farming experiences and connect with others.</p>
      </div>

      <div className="glass-panel rounded-[30px] p-6 mb-6">
        <form onSubmit={handlePost}>
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="What's on your mind?"
            className="field-input resize-none"
            rows="3"
          />
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={submitting || !newPost.trim()}
              className="primary-button"
            >
              <Send className="w-4 h-4 mr-2" />
              {submitting ? 'Posting...' : 'Post'}
            </button>
          </div>
        </form>
      </div>

      {/* Posts Feed */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading posts...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="glass-panel rounded-[30px] py-12 text-center">
          <p className="text-slate-600">No posts yet. Be the first to share!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => {
            const isLiked = post.likes?.some(like => 
              (typeof like === 'object' ? like._id : like) === user?._id
            );
            
            return (
              <div key={post._id} className="glass-panel rounded-[30px] p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {post.authorId?.name || 'Unknown User'}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {post.authorId?.role} • {post.authorId?.city} • {formatDate(post.createdAt)}
                    </p>
                  </div>
                </div>
                
                <p className="mb-4 whitespace-pre-wrap text-slate-700">{post.content}</p>
                
                <div className="mb-4 flex items-center gap-4 border-b border-slate-200/70 pb-4">
                  <button
                    onClick={() => handleLike(post._id)}
                    className={`flex items-center gap-2 px-3 py-1 rounded-full transition ${
                      isLiked
                        ? 'bg-red-50 text-red-600'
                        : 'text-slate-600 hover:bg-white/70'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                    <span>{post.likes?.length || 0}</span>
                  </button>
                  <div className="flex items-center gap-2 text-slate-600">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments?.length || 0}</span>
                  </div>
                </div>

                {/* Comments */}
                {post.comments && post.comments.length > 0 && (
                  <div className="space-y-3 mb-4">
                    {post.comments.map((comment, idx) => (
                      <div key={idx} className="rounded-2xl bg-white/70 p-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm font-medium text-slate-900">
                              {comment.userId?.name || 'Unknown'}
                            </p>
                            <p className="mt-1 text-sm text-slate-700">{comment.content}</p>
                          </div>
                          <span className="text-xs text-slate-500">
                            {formatDate(comment.createdAt)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add Comment */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={commentTexts[post._id] || ''}
                    onChange={(e) =>
                      setCommentTexts({ ...commentTexts, [post._id]: e.target.value })
                    }
                    placeholder="Write a comment..."
                    className="field-input mt-0 flex-1 py-2.5"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleComment(post._id);
                      }
                    }}
                  />
                  <button
                    onClick={() => handleComment(post._id)}
                    className="primary-button rounded-2xl px-4 py-2.5"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Community;

