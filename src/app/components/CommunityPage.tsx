import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Heart, MessageCircle, Share2, Bookmark, TrendingUp, Clock, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function CommunityPage() {
  const [activeTab, setActiveTab] = useState<'trending' | 'recent' | 'following'>('trending');

  const posts = [
    {
      id: 1,
      user: { name: 'Minh Anh', avatar: '👩‍🎨', verified: true },
      image: 'https://images.unsplash.com/photo-1678654196067-05233daaca58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlb3BsZSUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc2NzgwMDM5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Khoảnh khắc hạnh phúc 🌸',
      likes: 12453,
      comments: 892,
      shares: 234,
      timestamp: '2 giờ trước'
    },
    {
      id: 2,
      user: { name: 'Tuấn Việt', avatar: '🧑‍🎨', verified: false },
      image: 'https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY3NzI2ODU4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Thiên nhiên kỳ diệu 🏞️',
      likes: 8976,
      comments: 543,
      shares: 187,
      timestamp: '5 giờ trước'
    },
    {
      id: 3,
      user: { name: 'Lan Hương', avatar: '👸', verified: true },
      image: 'https://images.unsplash.com/photo-1716569355086-6caed45f6855?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NzcyMzQ1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Portrait sáng tạo với AI ✨',
      likes: 15234,
      comments: 1234,
      shares: 456,
      timestamp: '1 ngày trước'
    },
    {
      id: 4,
      user: { name: 'Hoàng Nam', avatar: '🤵', verified: false },
      image: 'https://images.unsplash.com/photo-1762436933065-fe6d7f51d4f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc2Nzc1NTU5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Urban vibes 🏙️',
      likes: 6543,
      comments: 321,
      shares: 98,
      timestamp: '1 ngày trước'
    },
    {
      id: 5,
      user: { name: 'Thu Trang', avatar: '👩‍🍳', verified: true },
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY3NzI2ODU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Food styling 🍜',
      likes: 9876,
      comments: 654,
      shares: 234,
      timestamp: '2 ngày trước'
    },
    {
      id: 6,
      user: { name: 'Quang Minh', avatar: '📸', verified: false },
      image: 'https://images.unsplash.com/photo-1567304441104-d7a7d3e4bc1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBza3l8ZW58MXx8fHwxNzY3Nzk1NDc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Golden hour magic 🌅',
      likes: 11234,
      comments: 789,
      shares: 345,
      timestamp: '3 ngày trước'
    }
  ];

  const tabs = [
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'recent', label: 'Mới nhất', icon: Clock },
    { id: 'following', label: 'Đang theo dõi', icon: Flame }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-black/50 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link to="/">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
              >
                <ArrowLeft className="w-5 h-5" />
              </motion.button>
            </Link>

            <h1 className="text-2xl font-bold text-white">Cộng Đồng</h1>

            <div className="w-10"></div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : 'bg-white/10 text-white/60 hover:bg-white/20'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-3xl overflow-hidden bg-white/5 backdrop-blur-lg border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              {/* User Info */}
              <div className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl">
                  {post.user.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1">
                    <span className="text-white font-semibold">{post.user.name}</span>
                    {post.user.verified && <span className="text-blue-400">✓</span>}
                  </div>
                  <span className="text-xs text-white/60">{post.timestamp}</span>
                </div>
              </div>

              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <ImageWithFallback 
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Caption */}
              <div className="p-4">
                <p className="text-white mb-3">{post.caption}</p>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <motion.button 
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-1 text-white/80 hover:text-pink-500 transition-colors"
                    >
                      <Heart className="w-5 h-5" />
                      <span className="text-sm">{(post.likes / 1000).toFixed(1)}K</span>
                    </motion.button>

                    <motion.button 
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-1 text-white/80 hover:text-blue-500 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm">{post.comments}</span>
                    </motion.button>

                    <motion.button 
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-1 text-white/80 hover:text-green-500 transition-colors"
                    >
                      <Share2 className="w-5 h-5" />
                      <span className="text-sm">{post.shares}</span>
                    </motion.button>
                  </div>

                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    className="text-white/80 hover:text-yellow-500 transition-colors"
                  >
                    <Bookmark className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
