import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Eraser, Wand2, Image as ImageIcon, Sun, Smile, Palette } from 'lucide-react';
import { motion } from 'motion/react';

export function AIEditorPage() {
  const aiFeatures = [
    {
      icon: Sparkles,
      title: 'Bộ Lọc AI',
      description: 'Hàng trăm bộ lọc AI chuyên nghiệp',
      path: '/ai-editor/filters',
      gradient: 'from-purple-500 to-pink-500',
      badge: 'HOT'
    },
    {
      icon: Eraser,
      title: 'Xóa Nền',
      description: 'Xóa nền tự động bằng AI',
      path: '/ai-editor/background-remover',
      gradient: 'from-blue-500 to-cyan-500',
      badge: 'PRO'
    },
    {
      icon: Wand2,
      title: 'Xóa Vật Thể',
      description: 'Xóa bất kỳ vật thể nào khỏi ảnh',
      path: '/ai-editor/object-remover',
      gradient: 'from-green-500 to-teal-500',
      badge: 'NEW'
    },
    {
      icon: ImageIcon,
      title: 'Nâng Cao Chất Lượng',
      description: 'Tăng độ phân giải và làm sắc nét ảnh',
      path: '/ai-editor/enhancer',
      gradient: 'from-orange-500 to-red-500',
      badge: 'PRO'
    },
    {
      icon: Sun,
      title: 'Thay Bầu Trời',
      description: 'Thay đổi bầu trời trong ảnh',
      path: '/ai-editor/sky-replacer',
      gradient: 'from-yellow-500 to-orange-500',
      badge: 'NEW'
    },
    {
      icon: Smile,
      title: 'Chỉnh Khuôn Mặt',
      description: 'Làm đẹp và chỉnh sửa khuôn mặt',
      path: '/ai-editor/face-editor',
      gradient: 'from-pink-500 to-purple-500',
      badge: 'HOT'
    },
    {
      icon: Palette,
      title: 'Phong Cách Nghệ Thuật',
      description: 'Chuyển ảnh thành tác phẩm nghệ thuật',
      path: '/ai-editor/art-style',
      gradient: 'from-indigo-500 to-purple-500',
      badge: 'PRO'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-black/50 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
              >
                <ArrowLeft className="w-5 h-5" />
              </motion.button>
            </Link>

            <div className="text-center">
              <h1 className="text-2xl font-bold text-white">AI Editor</h1>
              <p className="text-sm text-purple-200">Công nghệ AI thế hệ mới</p>
            </div>

            <div className="w-10"></div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <div className="inline-block mb-6">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mb-4">
            Chỉnh Sửa Ảnh Với AI
          </h2>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            Biến ảnh thường thành kiệt tác với công nghệ AI tiên tiến nhất
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiFeatures.map((feature, index) => (
            <motion.div
              key={feature.path}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={feature.path}>
                <div className="group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105">
                  {/* Badge */}
                  {feature.badge && (
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        feature.badge === 'HOT' ? 'bg-red-500 text-white' :
                        feature.badge === 'NEW' ? 'bg-green-500 text-white' :
                        'bg-yellow-500 text-black'
                      }`}>
                        {feature.badge}
                      </span>
                    </div>
                  )}

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-purple-200 text-sm">
                    {feature.description}
                  </p>

                  {/* Hover Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {[
            { label: 'AI Models', value: '50+' },
            { label: 'Ảnh đã xử lý', value: '100M+' },
            { label: 'Độ chính xác', value: '99%' }
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                {stat.value}
              </div>
              <div className="text-purple-200">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
