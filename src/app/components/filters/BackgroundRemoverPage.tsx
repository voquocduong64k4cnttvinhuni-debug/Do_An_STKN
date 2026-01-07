import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Upload, Wand2, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function BackgroundRemoverPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [backgroundType, setBackgroundType] = useState<'transparent' | 'color' | 'blur' | 'gradient'>('transparent');

  const demoImage = 'https://images.unsplash.com/photo-1716569355086-6caed45f6855';

  const handleProcess = () => {
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 2000);
  };

  const backgrounds = [
    { id: 'transparent', name: 'Trong Suốt', icon: '🔳', class: '' },
    { id: 'color', name: 'Màu Sắc', icon: '🎨', class: 'bg-gradient-to-br from-blue-500 to-purple-500' },
    { id: 'blur', name: 'Làm Mờ', icon: '💫', class: 'backdrop-blur-xl' },
    { id: 'gradient', name: 'Gradient', icon: '🌈', class: 'bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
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

            <h1 className="text-xl font-bold text-white">Xóa Nền AI</h1>

            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white"
            >
              <Download className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Image Display */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative max-w-2xl mx-auto mb-8"
        >
          {/* Checkered Background for Transparency */}
          <div className="relative rounded-3xl overflow-hidden" style={{
            backgroundImage: backgroundType === 'transparent' 
              ? 'linear-gradient(45deg, #808080 25%, transparent 25%), linear-gradient(-45deg, #808080 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #808080 75%), linear-gradient(-45deg, transparent 75%, #808080 75%)'
              : '',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
          }}>
            <div className={`${backgrounds.find(b => b.id === backgroundType)?.class} p-8`}>
              <ImageWithFallback
                src={demoImage}
                alt="Subject"
                className="w-full rounded-2xl shadow-2xl"
                style={{
                  mixBlendMode: backgroundType === 'transparent' ? 'normal' : 'normal'
                }}
              />
            </div>
          </div>

          {/* Processing Overlay */}
          {isProcessing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-lg rounded-3xl flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"
                />
                <p className="text-white font-semibold">Đang xử lý bằng AI...</p>
                <p className="text-purple-300 text-sm mt-2">Vui lòng đợi</p>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Process Button */}
        <div className="max-w-2xl mx-auto mb-8">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleProcess}
            disabled={isProcessing}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50"
          >
            <Wand2 className="w-6 h-6" />
            {isProcessing ? 'Đang Xử Lý...' : 'Xóa Nền Tự Động'}
          </motion.button>
        </div>

        {/* Background Options */}
        <div className="max-w-2xl mx-auto">
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5" />
            Chọn Nền Mới
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {backgrounds.map((bg) => (
              <motion.button
                key={bg.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setBackgroundType(bg.id as any)}
                className={`p-6 rounded-2xl border-2 transition-all ${
                  backgroundType === bg.id
                    ? 'border-purple-500 bg-white/10'
                    : 'border-white/20 bg-white/5 hover:border-white/40'
                }`}
              >
                <div className="text-4xl mb-3">{bg.icon}</div>
                <p className={`font-semibold ${
                  backgroundType === bg.id ? 'text-purple-400' : 'text-white'
                }`}>
                  {bg.name}
                </p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Upload New Image */}
        <div className="max-w-2xl mx-auto mt-8">
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="w-full py-4 rounded-2xl bg-white/10 backdrop-blur-lg border-2 border-dashed border-white/30 text-white font-semibold flex items-center justify-center gap-3 hover:bg-white/20 transition-all"
          >
            <Upload className="w-5 h-5" />
            Tải Ảnh Mới Lên
          </motion.button>
        </div>

        {/* Features List */}
        <div className="max-w-2xl mx-auto mt-12 grid md:grid-cols-3 gap-6">
          {[
            { icon: '🎯', title: 'Độ Chính Xác Cao', desc: 'AI nhận diện chính xác đối tượng' },
            { icon: '⚡', title: 'Xử Lý Nhanh', desc: 'Chỉ mất vài giây' },
            { icon: '🎨', title: 'Nhiều Tùy Chọn', desc: 'Thay đổi nền theo ý muốn' }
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
              <p className="text-purple-200 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
