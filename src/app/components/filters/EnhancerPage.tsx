import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Zap, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';
import * as Slider from '@radix-ui/react-slider';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function EnhancerPage() {
  const [brightness, setBrightness] = useState([100]);
  const [contrast, setContrast] = useState([100]);
  const [sharpness, setSharpness] = useState([100]);
  const [saturation, setSaturation] = useState([100]);
  const [isProcessing, setIsProcessing] = useState(false);

  const demoImage = 'https://images.unsplash.com/photo-1617634667039-8e4cb277ab46';

  const handleAutoEnhance = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setBrightness([110]);
      setContrast([115]);
      setSharpness([130]);
      setSaturation([120]);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-pink-900">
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

            <h1 className="text-xl font-bold text-white">Nâng Cao Chất Lượng</h1>

            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white"
            >
              <Download className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Image Preview */}
      <div className="relative h-[45vh] bg-black/50 flex items-center justify-center">
        <ImageWithFallback
          src={demoImage}
          alt="Enhanced"
          className="max-h-full max-w-full object-contain"
          style={{
            filter: `brightness(${brightness[0]}%) contrast(${contrast[0]}%) saturate(${saturation[0]}%)`
          }}
        />

        {isProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center"
          >
            <div className="text-center">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-16 h-16 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-4"
              >
                <Zap className="w-8 h-8 text-white" />
              </motion.div>
              <p className="text-white font-bold">AI Đang Nâng Cao...</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Auto Enhance Button */}
      <div className="container mx-auto px-4 py-6">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleAutoEnhance}
          disabled={isProcessing}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-lg flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-orange-500/50 transition-all disabled:opacity-50 mb-6"
        >
          <Zap className="w-6 h-6" />
          Tự Động Nâng Cao
        </motion.button>
      </div>

      {/* Manual Controls */}
      <div className="bg-black/50 backdrop-blur-lg border-t border-white/10 pb-safe">
        <div className="container mx-auto px-4 py-6 space-y-6">
          {/* Brightness */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">☀️ Độ Sáng</span>
              <span className="text-orange-400 font-bold">{brightness[0]}%</span>
            </div>
            <Slider.Root
              className="relative flex items-center select-none touch-none w-full h-5"
              value={brightness}
              onValueChange={setBrightness}
              max={200}
              min={50}
              step={5}
            >
              <Slider.Track className="bg-white/20 relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full h-full" />
              </Slider.Track>
              <Slider.Thumb className="block w-6 h-6 bg-white shadow-lg rounded-full" />
            </Slider.Root>
          </div>

          {/* Contrast */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">◐ Độ Tương Phản</span>
              <span className="text-orange-400 font-bold">{contrast[0]}%</span>
            </div>
            <Slider.Root
              className="relative flex items-center select-none touch-none w-full h-5"
              value={contrast}
              onValueChange={setContrast}
              max={200}
              min={50}
              step={5}
            >
              <Slider.Track className="bg-white/20 relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-gradient-to-r from-orange-500 to-red-500 rounded-full h-full" />
              </Slider.Track>
              <Slider.Thumb className="block w-6 h-6 bg-white shadow-lg rounded-full" />
            </Slider.Root>
          </div>

          {/* Sharpness */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">✨ Độ Sắc Nét</span>
              <span className="text-orange-400 font-bold">{sharpness[0]}%</span>
            </div>
            <Slider.Root
              className="relative flex items-center select-none touch-none w-full h-5"
              value={sharpness}
              onValueChange={setSharpness}
              max={200}
              min={50}
              step={5}
            >
              <Slider.Track className="bg-white/20 relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-gradient-to-r from-red-500 to-pink-500 rounded-full h-full" />
              </Slider.Track>
              <Slider.Thumb className="block w-6 h-6 bg-white shadow-lg rounded-full" />
            </Slider.Root>
          </div>

          {/* Saturation */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">🎨 Độ Bão Hòa</span>
              <span className="text-orange-400 font-bold">{saturation[0]}%</span>
            </div>
            <Slider.Root
              className="relative flex items-center select-none touch-none w-full h-5"
              value={saturation}
              onValueChange={setSaturation}
              max={200}
              min={0}
              step={5}
            >
              <Slider.Track className="bg-white/20 relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-full h-full" />
              </Slider.Track>
              <Slider.Thumb className="block w-6 h-6 bg-white shadow-lg rounded-full" />
            </Slider.Root>
          </div>
        </div>
      </div>
    </div>
  );
}
