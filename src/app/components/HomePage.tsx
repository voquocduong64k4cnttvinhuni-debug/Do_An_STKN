import { Link } from 'react-router-dom';
import { Camera, Users, Sparkles, User } from 'lucide-react';
import { motion } from 'motion/react';

export function HomePage() {
  const features = [
    {
      icon: Camera,
      title: 'Chụp Ảnh',
      description: 'Camera chuyên nghiệp với nhiều chế độ chụp',
      path: '/camera',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Sparkles,
      title: 'AI Chỉnh Sửa',
      description: 'Công nghệ AI tiên tiến để chỉnh sửa ảnh',
      path: '/ai-editor',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: 'Cộng Đồng',
      description: 'Chia sẻ và khám phá ảnh từ cộng đồng',
      path: '/community',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: User,
      title: 'Hồ Sơ',
      description: 'Quản lý ảnh và cài đặt cá nhân',
      path: '/profile',
      gradient: 'from-green-500 to-teal-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="p-6 text-white"
      >
        <h1 className="text-4xl font-black text-center bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400">
          📸 SnapAI Pro
        </h1>
        <p className="text-center mt-2 text-purple-200">Chụp • Chỉnh • Chia sẻ</p>
      </motion.header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Ứng Dụng Chụp Ảnh AI Thế Hệ Mới
          </h2>
          <p className="text-xl text-purple-200">
            Sáng tạo không giới hạn với công nghệ AI tiên tiến
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.path}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 * (index + 1) }}
            >
              <Link to={feature.path}>
                <div className="group relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                  
                  <div className="relative z-10">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {feature.title}
                    </h3>
                    
                    <p className="text-purple-200">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto"
        >
          {[
            { label: 'Người dùng', value: '10M+' },
            { label: 'Ảnh đã chụp', value: '50M+' },
            { label: 'AI Features', value: '20+' }
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400">
                {stat.value}
              </div>
              <div className="text-purple-200 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
