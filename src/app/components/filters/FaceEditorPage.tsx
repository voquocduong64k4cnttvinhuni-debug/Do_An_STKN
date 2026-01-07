import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Smile, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import * as Slider from '@radix-ui/react-slider';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function FaceEditorPage() {
  const [smoothness, setSmoothness] = useState([50]);
  const [eyeSize, setEyeSize] = useState([50]);
  const [faceSlim, setFaceSlim] = useState([50]);
  const [noseSize, setNoseSize] = useState([50]);

  const demoImage = 'https://images.unsplash.com/photo-1716569355086-6caed45f6855';

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-purple-900 to-indigo-900">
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

            <h1 className="text-xl font-bold text-white">Chỉnh Khuôn Mặt</h1>

            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white"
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
          className="relative max-w-md mx-auto mb-8 rounded-3xl overflow-hidden"
        >
          <ImageWithFallback
            src={demoImage}
            alt="Face Edit"
            className="w-full"
          />
          
          {/* AI Detection Overlay */}
          <div className="absolute top-4 right-4">
            <div className="px-3 py-2 rounded-full bg-black/50 backdrop-blur-lg text-white flex items-center gap-2">
              <Smile className="w-4 h-4 text-pink-400" />
              <span className="text-xs font-semibold">AI Detected</span>
            </div>
          </div>
        </motion.div>

        {/* Quick Presets */}
        <div className="max-w-2xl mx-auto mb-8">
          <h3 className="text-white font-bold mb-4">⚡ Làm Đẹp Nhanh</h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Tự Nhiên', icon: '✨' },
              { label: 'Ngọt Ngào', icon: '💕' },
              { label: 'Mạnh Mẽ', icon: '💪' }
            ].map((preset) => (
              <motion.button
                key={preset.label}
                whileTap={{ scale: 0.95 }}
                className="p-4 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 transition-all"
              >
                <div className="text-3xl mb-2">{preset.icon}</div>
                <p className="text-white font-semibold text-sm">{preset.label}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Manual Controls */}
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Smoothness */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">✨ Làm Mịn Da</span>
              <span className="text-pink-400 font-bold">{smoothness[0]}%</span>
            </div>
            <Slider.Root
              className="relative flex items-center select-none touch-none w-full h-5"
              value={smoothness}
              onValueChange={setSmoothness}
              max={100}
              min={0}
              step={5}
            >
              <Slider.Track className="bg-white/20 relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-gradient-to-r from-pink-500 to-purple-500 rounded-full h-full" />
              </Slider.Track>
              <Slider.Thumb className="block w-6 h-6 bg-white shadow-lg rounded-full" />
            </Slider.Root>
          </div>

          {/* Eye Size */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">👁️ Kích Thước Mắt</span>
              <span className="text-pink-400 font-bold">{eyeSize[0]}%</span>
            </div>
            <Slider.Root
              className="relative flex items-center select-none touch-none w-full h-5"
              value={eyeSize}
              onValueChange={setEyeSize}
              max={100}
              min={0}
              step={5}
            >
              <Slider.Track className="bg-white/20 relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full h-full" />
              </Slider.Track>
              <Slider.Thumb className="block w-6 h-6 bg-white shadow-lg rounded-full" />
            </Slider.Root>
          </div>

          {/* Face Slim */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">😊 Gầy Mặt</span>
              <span className="text-pink-400 font-bold">{faceSlim[0]}%</span>
            </div>
            <Slider.Root
              className="relative flex items-center select-none touch-none w-full h-5"
              value={faceSlim}
              onValueChange={setFaceSlim}
              max={100}
              min={0}
              step={5}
            >
              <Slider.Track className="bg-white/20 relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-gradient-to-r from-purple-500 to-pink-500 rounded-full h-full" />
              </Slider.Track>
              <Slider.Thumb className="block w-6 h-6 bg-white shadow-lg rounded-full" />
            </Slider.Root>
          </div>

          {/* Nose Size */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">👃 Kích Thước Mũi</span>
              <span className="text-pink-400 font-bold">{noseSize[0]}%</span>
            </div>
            <Slider.Root
              className="relative flex items-center select-none touch-none w-full h-5"
              value={noseSize}
              onValueChange={setNoseSize}
              max={100}
              min={0}
              step={5}
            >
              <Slider.Track className="bg-white/20 relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full h-full" />
              </Slider.Track>
              <Slider.Thumb className="block w-6 h-6 bg-white shadow-lg rounded-full" />
            </Slider.Root>
          </div>

          {/* Apply Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-lg flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-pink-500/50 transition-all mt-8"
          >
            <Sparkles className="w-6 h-6" />
            Áp Dụng Chỉnh Sửa
          </motion.button>

          {/* Features */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {[
              { icon: '🎯', title: 'Nhận Diện Chính Xác', desc: 'AI nhận diện 68 điểm trên khuôn mặt' },
              { icon: '🌟', title: 'Tự Nhiên', desc: 'Kết quả tự nhiên, không giả tạo' }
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
    </div>
  );
}
