import { Link } from 'react-router-dom';
import { ArrowLeft, Settings, Camera, Heart, Image as ImageIcon, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProfilePage() {
  const myPhotos = [
    'https://images.unsplash.com/photo-1678654196067-05233daaca58',
    'https://images.unsplash.com/photo-1617634667039-8e4cb277ab46',
    'https://images.unsplash.com/photo-1716569355086-6caed45f6855',
    'https://images.unsplash.com/photo-1762436933065-fe6d7f51d4f3',
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
    'https://images.unsplash.com/photo-1567304441104-d7a7d3e4bc1b'
  ];

  const stats = [
    { label: 'Ảnh', value: '234', icon: ImageIcon },
    { label: 'Người theo dõi', value: '12.5K', icon: Users },
    { label: 'Yêu thích', value: '45.2K', icon: Heart }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-black/30 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          </Link>

          <h1 className="text-xl font-bold text-white">Hồ Sơ</h1>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
          >
            <Settings className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center mb-8"
        >
          <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-900 to-pink-900 flex items-center justify-center text-6xl">
              👨‍🎨
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-2">Nguyễn Văn A</h2>
          <p className="text-purple-200 mb-4">@vananguyen • Nhiếp ảnh gia AI</p>

          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold">
              ✓ Verified Creator
            </span>
            <span className="px-4 py-2 rounded-full bg-yellow-500/20 text-yellow-400 text-sm font-semibold">
              ⭐ Pro Member
            </span>
          </div>

          <p className="text-white/80 max-w-md mx-auto mb-6">
            Đam mê nhiếp ảnh và công nghệ AI. Tạo ra những bức ảnh đẹp với sự trợ giúp của AI 📸✨
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20"
              >
                <div className="flex justify-center mb-2">
                  <stat.icon className="w-5 h-5 text-purple-300" />
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-purple-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center mt-6">
            <Link to="/camera">
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold flex items-center gap-2"
              >
                <Camera className="w-5 h-5" />
                Chụp ảnh mới
              </motion.button>
            </Link>

            <motion.button
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-white font-semibold"
            >
              Chỉnh sửa hồ sơ
            </motion.button>
          </div>
        </motion.div>

        {/* Photos Grid */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white">Ảnh của tôi</h3>
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold">
                Tất cả
              </button>
              <button className="px-4 py-2 rounded-full bg-white/10 text-white text-sm">
                Yêu thích
              </button>
              <button className="px-4 py-2 rounded-full bg-white/10 text-white text-sm">
                Bộ sưu tập
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {myPhotos.map((photo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
              >
                <ImageWithFallback
                  src={photo}
                  alt={`Photo ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between text-white text-sm">
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4" />
                        <span>{Math.floor(Math.random() * 5000)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" />
                        <span>AI Edited</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
