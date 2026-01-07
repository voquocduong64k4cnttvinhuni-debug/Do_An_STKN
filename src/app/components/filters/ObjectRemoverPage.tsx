import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Eraser, Undo, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import * as Slider from '@radix-ui/react-slider';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function ObjectRemoverPage() {
  const [brushSize, setBrushSize] = useState([30]);
  const [isErasing, setIsErasing] = useState(false);

  const demoImage = 'https://images.unsplash.com/photo-1762436933065-fe6d7f51d4f3';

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

            <h1 className="text-xl font-bold text-white">Xóa Vật Thể AI</h1>

            <div className="flex gap-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
              >
                <Undo className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center text-white"
              >
                <Download className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Canvas */}
      <div className="relative h-[65vh] bg-gray-900 flex items-center justify-center">
        <ImageWithFallback
          src={demoImage}
          alt="Edit Image"
          className="max-h-full max-w-full object-contain"
        />
        
        {/* Eraser Cursor Indicator */}
        {isErasing && (
          <div 
            className="absolute pointer-events-none border-2 border-white rounded-full"
            style={{
              width: brushSize[0],
              height: brushSize[0],
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)'
            }}
          />
        )}
      </div>

      {/* Tools Panel */}
      <div className="bg-gray-900 border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          {/* Brush Size */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold flex items-center gap-2">
                <Eraser className="w-5 h-5" />
                Kích Thước Cọ
              </span>
              <span className="text-green-400 font-bold">{brushSize[0]}px</span>
            </div>
            <Slider.Root
              className="relative flex items-center select-none touch-none w-full h-5"
              value={brushSize}
              onValueChange={setBrushSize}
              max={100}
              min={10}
              step={5}
            >
              <Slider.Track className="bg-white/20 relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-gradient-to-r from-green-500 to-teal-500 rounded-full h-full" />
              </Slider.Track>
              <Slider.Thumb className="block w-6 h-6 bg-white shadow-lg rounded-full hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </Slider.Root>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsErasing(!isErasing)}
              className={`py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                isErasing
                  ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white'
                  : 'bg-white/10 text-white border-2 border-white/20'
              }`}
            >
              <Eraser className="w-5 h-5" />
              {isErasing ? 'Đang Xóa' : 'Bắt Đầu Xóa'}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              className="py-4 rounded-2xl bg-white/10 text-white font-bold flex items-center justify-center gap-2 border-2 border-white/20"
            >
              <RotateCcw className="w-5 h-5" />
              Làm Lại
            </motion.button>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-black border-t border-white/10 pb-safe">
        <div className="container mx-auto px-4 py-6">
          <h3 className="text-white font-bold mb-4">📝 Hướng Dẫn Sử Dụng</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { step: '1', title: 'Chọn Vùng', desc: 'Vẽ lên vật thể cần xóa' },
              { step: '2', title: 'AI Xử Lý', desc: 'AI tự động nhận diện và xóa' },
              { step: '3', title: 'Hoàn Thiện', desc: 'Tải về hoặc chỉnh sửa thêm' }
            ].map((item) => (
              <div key={item.step} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center text-white font-bold mb-3">
                  {item.step}
                </div>
                <h4 className="text-white font-bold mb-1">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
