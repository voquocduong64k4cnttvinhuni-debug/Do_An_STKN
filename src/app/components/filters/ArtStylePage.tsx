import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Palette, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function ArtStylePage() {
  const [selectedStyle, setSelectedStyle] = useState('original');
  const [isProcessing, setIsProcessing] = useState(false);

  const demoImage = 'https://images.unsplash.com/photo-1678654196067-05233daaca58';

  const artStyles = [
    { id: 'original', name: 'Gốc', emoji: '📷', desc: 'Ảnh gốc' },
    { id: 'oil-painting', name: 'Sơn Dầu', emoji: '🎨', desc: 'Tranh sơn dầu cổ điển' },
    { id: 'watercolor', name: 'Màu Nước', emoji: '🖌️', desc: 'Phong cách màu nước nhẹ nhàng' },
    { id: 'sketch', name: 'Phác Họa', emoji: '✏️', desc: 'Bản phác họa bằng chì' },
    { id: 'anime', name: 'Anime', emoji: '🎌', desc: 'Phong cách anime Nhật Bản' },
    { id: 'cartoon', name: 'Hoạt Hình', emoji: '🎬', desc: 'Cartoon đầy màu sắc' },
    { id: 'pop-art', name: 'Pop Art', emoji: '💥', desc: 'Nghệ thuật đại chúng' },
    { id: 'renaissance', name: 'Phục Hưng', emoji: '🏛️', desc: 'Thời kỳ phục hưng' },
    { id: 'cyberpunk', name: 'Cyberpunk', emoji: '🤖', desc: 'Tương lai công nghệ' },
    { id: 'impressionism', name: 'Ấn Tượng', emoji: '🌅', desc: 'Trường phái ấn tượng' },
    { id: 'abstract', name: 'Trừu Tượng', emoji: '🎭', desc: 'Nghệ thuật trừu tượng' },
    { id: 'pixel-art', name: 'Pixel Art', emoji: '👾', desc: 'Phong cách 8-bit' }
  ];

  const handleApplyStyle = () => {
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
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

            <h1 className="text-xl font-bold text-white">Phong Cách Nghệ Thuật</h1>

            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white"
            >
              <Download className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Image Preview */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative max-w-2xl mx-auto mb-8"
        >
          <div className="relative rounded-3xl overflow-hidden">
            <ImageWithFallback
              src={demoImage}
              alt="Art Style Preview"
              className="w-full"
            />
            
            {/* Processing Overlay */}
            {isProcessing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center"
              >
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"
                  />
                  <p className="text-white font-bold text-lg">AI Đang Xử Lý...</p>
                  <p className="text-purple-300 text-sm mt-2">Tạo tác phẩm nghệ thuật</p>
                </div>
              </motion.div>
            )}

            {/* Style Badge */}
            <div className="absolute top-4 right-4">
              <div className="px-4 py-2 rounded-full bg-black/50 backdrop-blur-lg text-white flex items-center gap-2">
                <Palette className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-semibold">
                  {artStyles.find(s => s.id === selectedStyle)?.name}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Apply Button */}
        <div className="max-w-2xl mx-auto mb-8">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleApplyStyle}
            disabled={isProcessing || selectedStyle === 'original'}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold text-lg flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles className="w-6 h-6" />
            {isProcessing ? 'Đang Xử Lý...' : 'Áp Dụng Phong Cách'}
          </motion.button>
        </div>

        {/* Art Styles Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <Palette className="w-6 h-6 text-white" />
            <h3 className="text-white font-bold text-lg">Chọn Phong Cách</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {artStyles.map((style) => (
              <motion.button
                key={style.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedStyle(style.id)}
                className="group"
              >
                <div className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                  selectedStyle === style.id
                    ? 'border-purple-500 shadow-lg shadow-purple-500/50'
                    : 'border-white/20 hover:border-white/40'
                }`}>
                  {/* Preview Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20"></div>
                  
                  {/* Emoji Icon */}
                  <div className="relative w-full h-full flex items-center justify-center text-6xl">
                    {style.emoji}
                  </div>

                  {/* Selected Indicator */}
                  {selectedStyle === style.id && (
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-500/50 to-transparent"></div>
                  )}
                </div>

                <div className="mt-2">
                  <p className={`text-sm font-bold transition-colors ${
                    selectedStyle === style.id ? 'text-purple-400' : 'text-white'
                  }`}>
                    {style.name}
                  </p>
                  <p className="text-xs text-white/60">{style.desc}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="max-w-4xl mx-auto mt-16 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '🎨',
              title: 'Đa Dạng Phong Cách',
              desc: '12+ phong cách nghệ thuật từ cổ điển đến hiện đại'
            },
            {
              icon: '🤖',
              title: 'AI Thế Hệ Mới',
              desc: 'Công nghệ deep learning tiên tiến nhất'
            },
            {
              icon: '⚡',
              title: 'Kết Quả Tức Thì',
              desc: 'Xử lý nhanh chóng, chỉ trong vài giây'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h4 className="text-white font-bold text-lg mb-2">{feature.title}</h4>
              <p className="text-purple-200 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Gallery Examples */}
        <div className="max-w-4xl mx-auto mt-16">
          <h3 className="text-white font-bold text-2xl text-center mb-8">
            ✨ Ví Dụ Kết Quả
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/10"
              >
                <ImageWithFallback
                  src={demoImage}
                  alt={`Example ${i}`}
                  className="w-full h-full object-cover opacity-80"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
