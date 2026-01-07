import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Share2, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import * as Slider from '@radix-ui/react-slider';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function FiltersPage() {
  const [selectedFilter, setSelectedFilter] = useState('original');
  const [intensity, setIntensity] = useState([100]);

  const filters = [
    { id: 'original', name: 'Gốc', style: '' },
    { id: 'vivid', name: 'Sống Động', style: 'saturate-150 contrast-110' },
    { id: 'dramatic', name: 'Kịch Tính', style: 'contrast-125 brightness-90' },
    { id: 'vintage', name: 'Retro', style: 'sepia-30 contrast-120' },
    { id: 'bw', name: 'Đen Trắng', style: 'grayscale' },
    { id: 'warm', name: 'Ấm Áp', style: 'hue-rotate-15 saturate-120' },
    { id: 'cool', name: 'Lạnh Lẽo', style: 'hue-rotate-180 saturate-110' },
    { id: 'golden', name: 'Hoàng Kim', style: 'sepia-50 saturate-150 brightness-110' },
    { id: 'neon', name: 'Neon', style: 'saturate-200 contrast-120 brightness-110' },
    { id: 'sunset', name: 'Hoàng Hôn', style: 'sepia-40 saturate-140 hue-rotate-30' },
    { id: 'arctic', name: 'Băng Giá', style: 'hue-rotate-210 saturate-120 brightness-110' },
    { id: 'forest', name: 'Rừng Xanh', style: 'hue-rotate-90 saturate-130' }
  ];

  const demoImage = 'https://images.unsplash.com/photo-1678654196067-05233daaca58';

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-black/80 backdrop-blur-lg border-b border-white/10">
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

            <h1 className="text-xl font-bold text-white">Bộ Lọc AI</h1>

            <div className="flex gap-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
              >
                <Share2 className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white"
              >
                <Download className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Preview */}
      <div className="relative h-[60vh] flex items-center justify-center bg-gray-900">
        <ImageWithFallback
          src={demoImage}
          alt="Preview"
          className={`max-h-full max-w-full object-contain ${filters.find(f => f.id === selectedFilter)?.style}`}
          style={{ opacity: intensity[0] / 100 }}
        />
      </div>

      {/* Intensity Slider */}
      <div className="bg-gray-900 border-t border-white/10 p-6">
        <div className="container mx-auto max-w-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-semibold">Cường Độ</span>
            <span className="text-purple-400 font-bold">{intensity[0]}%</span>
          </div>
          <Slider.Root
            className="relative flex items-center select-none touch-none w-full h-5"
            value={intensity}
            onValueChange={setIntensity}
            max={100}
            step={1}
          >
            <Slider.Track className="bg-white/20 relative grow rounded-full h-2">
              <Slider.Range className="absolute bg-gradient-to-r from-purple-500 to-pink-500 rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb className="block w-6 h-6 bg-white shadow-lg rounded-full hover:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-500" />
          </Slider.Root>
        </div>
      </div>

      {/* Filters List */}
      <div className="bg-black border-t border-white/10 pb-safe">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold text-lg">Chọn Bộ Lọc</h2>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedFilter('original')}
              className="flex items-center gap-2 text-purple-400 hover:text-purple-300"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="text-sm">Reset</span>
            </motion.button>
          </div>

          <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
            {filters.map((filter) => (
              <motion.button
                key={filter.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedFilter(filter.id)}
                className="group"
              >
                <div className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                  selectedFilter === filter.id
                    ? 'border-purple-500 shadow-lg shadow-purple-500/50'
                    : 'border-white/20 hover:border-white/40'
                }`}>
                  <ImageWithFallback
                    src={demoImage}
                    alt={filter.name}
                    className={`w-full h-full object-cover ${filter.style}`}
                  />
                  {selectedFilter === filter.id && (
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-500/50 to-transparent"></div>
                  )}
                </div>
                <p className={`text-center mt-2 text-sm font-semibold transition-colors ${
                  selectedFilter === filter.id ? 'text-purple-400' : 'text-white/60'
                }`}>
                  {filter.name}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
