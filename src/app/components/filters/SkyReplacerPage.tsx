import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Cloud, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function SkyReplacerPage() {
  const [selectedSky, setSelectedSky] = useState('sunset');

  const demoImage = 'https://images.unsplash.com/photo-1567304441104-d7a7d3e4bc1b';

  const skies = [
    { id: 'sunset', name: 'Hoàng Hôn', emoji: '🌅', color: 'from-orange-500 to-pink-500' },
    { id: 'sunrise', name: 'Bình Minh', emoji: '🌄', color: 'from-yellow-400 to-orange-400' },
    { id: 'blue', name: 'Trời Xanh', emoji: '☀️', color: 'from-blue-400 to-cyan-400' },
    { id: 'cloudy', name: 'Nhiều Mây', emoji: '☁️', color: 'from-gray-400 to-gray-300' },
    { id: 'night', name: 'Đêm Sao', emoji: '🌃', color: 'from-indigo-900 to-purple-900' },
    { id: 'aurora', name: 'Cực Quang', emoji: '🌌', color: 'from-green-400 via-blue-500 to-purple-600' },
    { id: 'storm', name: 'Bão Tố', emoji: '⛈️', color: 'from-gray-700 to-gray-900' },
    { id: 'rainbow', name: 'Cầu Vồng', emoji: '🌈', color: 'from-red-400 via-yellow-400 to-blue-400' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-900 via-orange-900 to-red-900">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-black/50 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/ai-editor">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
              >
                <ArrowLeft className="w-5 h-5" />
              </motion.button>
            </Link>

            <h1 className="text-xl font-bold text-white">Thay Bầu Trời</h1>

            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center text-white"
            >
              <Download className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Image Preview */}
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative max-w-3xl mx-auto mb-8 rounded-3xl overflow-hidden"
        >
          <div className="relative">
            <ImageWithFallback
              src={demoImage}
              alt="Sky Replacement"
              className="w-full"
            />
            {/* Sky Overlay Simulation */}
            <div className={`absolute inset-0 bg-gradient-to-b ${
              skies.find(s => s.id === selectedSky)?.color
            } opacity-40 mix-blend-multiply`}></div>
          </div>

          {/* AI Processing Badge */}
          <div className="absolute top-4 right-4">
            <div className="px-4 py-2 rounded-full bg-black/50 backdrop-blur-lg text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-semibold">AI Powered</span>
            </div>
          </div>
        </motion.div>

        {/* Sky Selection */}
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <Cloud className="w-6 h-6 text-white" />
            <h3 className="text-white font-bold text-lg">Chọn Bầu Trời</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skies.map((sky) => (
              <motion.button
                key={sky.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedSky(sky.id)}
                className="group relative"
              >
                <div className={`aspect-video rounded-2xl overflow-hidden border-2 transition-all ${
                  selectedSky === sky.id
                    ? 'border-yellow-500 shadow-lg shadow-yellow-500/50'
                    : 'border-white/20 hover:border-white/40'
                }`}>
                  <div className={`w-full h-full bg-gradient-to-br ${sky.color} flex items-center justify-center text-4xl`}>
                    {sky.emoji}
                  </div>
                  
                  {selectedSky === sky.id && (
                    <div className="absolute inset-0 bg-yellow-500/20"></div>
                  )}
                </div>
                
                <p className={`text-center mt-2 text-sm font-semibold transition-colors ${
                  selectedSky === sky.id ? 'text-yellow-400' : 'text-white/60'
                }`}>
                  {sky.name}
                </p>
              </motion.button>
            ))}
          </div>

          {/* Apply Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="w-full mt-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold text-lg flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-yellow-500/50 transition-all"
          >
            <Sparkles className="w-6 h-6" />
            Áp Dụng Bầu Trời
          </motion.button>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { icon: '🎯', title: 'Tự Động Nhận Diện', desc: 'AI tự động phát hiện vùng trời' },
              { icon: '🌈', title: 'Tự Nhiên', desc: 'Kết quả trông rất thật' },
              { icon: '⚡', title: 'Nhanh Chóng', desc: 'Xử lý trong vài giây' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10"
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h4 className="text-white font-bold mb-2">{feature.title}</h4>
                <p className="text-orange-200 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
