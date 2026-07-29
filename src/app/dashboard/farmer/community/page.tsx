'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { CROPS_DATA } from '@/lib/mockData';
import { Users, ThumbsUp, MessageSquare, Plus, ShieldCheck, Send, Image as ImageIcon } from 'lucide-react';

export default function CommunityPage() {
  const { forumPosts, addForumPost, addComment, toggleLikePost, user } = useApp();

  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [title, setTitle] = useState('');
  const [crop, setCrop] = useState('Tomato');
  const [category, setCategory] = useState<'Disease Diagnosis' | 'Organic Farming' | 'Government Schemes' | 'General Care'>('Disease Diagnosis');
  const [content, setContent] = useState('');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    addForumPost(title, crop, category, content);
    setTitle('');
    setContent('');
    setShowNewPostModal(false);
  };

  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;
    addComment(postId, text);
    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-cyan-400" />
            <span>Farmer & Expert Community Forum</span>
          </h1>
          <p className="text-xs text-slate-400">Ask crop care questions, share field experiences, and consult certified agronomists</p>
        </div>

        <button
          onClick={() => setShowNewPostModal(true)}
          className="px-4 py-2.5 rounded-xl bg-agri-500 hover:bg-agri-400 text-white font-bold text-xs shadow-lg shadow-agri-500/30 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Ask New Question</span>
        </button>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {forumPosts.map((post) => (
          <div key={post.id} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            {/* Author Bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{post.authorAvatar}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{post.author}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px]">
                      {post.authorRole}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500">{post.date}</span>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[10px] font-bold">
                {post.category} • {post.crop}
              </span>
            </div>

            {/* Post Content */}
            <div className="space-y-2">
              <h3 className="text-base font-bold text-white">{post.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{post.content}</p>
              {post.image && (
                <img
                  src={post.image}
                  alt={post.crop}
                  className="w-full max-h-64 object-cover rounded-2xl border border-slate-800"
                />
              )}
            </div>

            {/* Actions Bar */}
            <div className="pt-2 border-t border-slate-800/80 flex items-center gap-6 text-xs text-slate-400">
              <button
                onClick={() => toggleLikePost(post.id)}
                className="flex items-center gap-1.5 hover:text-agri-400 font-medium transition-colors"
              >
                <ThumbsUp className="w-4 h-4" />
                <span>{post.likes} Helpful Likes</span>
              </button>

              <span className="flex items-center gap-1.5 font-medium">
                <MessageSquare className="w-4 h-4" />
                <span>{post.commentsCount} Comments</span>
              </span>
            </div>

            {/* Comments List */}
            {post.comments.length > 0 && (
              <div className="space-y-3 pt-3 border-t border-slate-800/50 bg-slate-950/40 p-4 rounded-2xl">
                {post.comments.map((c) => (
                  <div key={c.id} className="text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 font-bold text-slate-200">
                        <span>{c.author}</span>
                        {c.isVerifiedExpert && (
                          <span className="flex items-center gap-1 text-[9px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded">
                            <ShieldCheck className="w-3 h-3 text-blue-400" /> Expert Verified
                          </span>
                        )}
                      </div>
                      <span className="text-[9px] text-slate-500">{c.date}</span>
                    </div>
                    <p className="text-slate-300 pl-2 border-l-2 border-slate-800 leading-relaxed">
                      {c.text}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Add Comment Input */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="text"
                placeholder="Write a comment or advice..."
                value={commentInputs[post.id] || ''}
                onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                className="flex-1 py-2 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-agri-500"
              />
              <button
                onClick={() => handleAddComment(post.id)}
                className="p-2 rounded-xl bg-agri-500 hover:bg-agri-400 text-white font-bold text-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Post Modal */}
      {showNewPostModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-lg w-full space-y-4">
            <h3 className="text-lg font-bold text-white">Ask Question in Community</h3>

            <form onSubmit={handlePostSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-300">Question Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Yellow spot issue on lower tomato leaves..."
                  className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-agri-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-300">Target Crop</label>
                  <select
                    value={crop}
                    onChange={(e) => setCrop(e.target.value)}
                    className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                  >
                    {CROPS_DATA.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-300">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                  >
                    <option value="Disease Diagnosis">Disease Diagnosis</option>
                    <option value="Organic Farming">Organic Farming</option>
                    <option value="Government Schemes">Government Schemes</option>
                    <option value="General Care">General Care</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300">Detailed Description</label>
                <textarea
                  required
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Describe crop age, weather conditions, symptoms observed..."
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-agri-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewPostModal(false)}
                  className="px-4 py-2 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs bg-agri-500 hover:bg-agri-400 text-white font-bold rounded-xl shadow-lg"
                >
                  Publish Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
