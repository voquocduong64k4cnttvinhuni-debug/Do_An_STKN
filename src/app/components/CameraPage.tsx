import { useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Webcam from 'react-webcam';
import { Camera, Zap, Image, ArrowLeft, RotateCw, Grid3x3, Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';

export function CameraPage() {
  const webcamRef = useRef<Webcam>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [flashMode, setFlashMode] = useState(false);
  const [gridMode, setGridMode] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setCapturedImage(imageSrc);
      // Flash effect
      setFlashMode(true);
      setTimeout(() => setFlashMode(false), 200);
    }
  }, []);

  const switchCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 flex items-center justify-between">
        <Link to="/">
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-lg flex items-center justify-center text-white"
          >
            <ArrowLeft className="w-6 h-6" />
          </motion.button>
        </Link>

        <div className="flex gap-3">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setGridMode(!gridMode)}
            className={`w-12 h-12 rounded-full backdrop-blur-lg flex items-center justify-center ${gridMode ? 'bg-yellow-500 text-black' : 'bg-white/20 text-white'}`}
          >
            <Grid3x3 className="w-6 h-6" />
          </motion.button>

          <Link to="/ai-editor">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white"
            >
              <Zap className="w-6 h-6" />
            </motion.button>
          </Link>
        </div>
      </div>

      {/* Camera View */}
      <div className="relative w-full h-screen">
        {!capturedImage ? (
          <>
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              videoConstraints={{ facingMode }}
              className="w-full h-full object-cover"
            />
            
            {/* Grid Overlay */}
            {gridMode && (
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="border border-white/30"></div>
                ))}
              </div>
            )}
          </>
        ) : (
          <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
        )}

        {/* Flash Effect */}
        {flashMode && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            className="absolute inset-0 bg-white z-30"
          />
        )}
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-8 bg-gradient-to-t from-black/80 to-transparent">
        {!capturedImage ? (
          <div className="flex items-center justify-center gap-8">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-lg flex items-center justify-center"
            >
              <Image className="w-6 h-6 text-white" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={capture}
              className="w-20 h-20 rounded-full bg-white border-4 border-gray-300 hover:bg-gray-100 transition-colors"
            >
              <div className="w-full h-full rounded-full border-2 border-black"></div>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={switchCamera}
              className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-lg flex items-center justify-center"
            >
              <RotateCw className="w-6 h-6 text-white" />
            </motion.button>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-4">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setCapturedImage(null)}
              className="px-8 py-4 rounded-full bg-white/20 backdrop-blur-lg text-white font-semibold"
            >
              Chụp lại
            </motion.button>

            <Link to="/ai-editor">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold flex items-center gap-2"
              >
                <Zap className="w-5 h-5" />
                Chỉnh sửa AI
              </motion.button>
            </Link>
          </div>
        )}
      </div>

      {/* Mode Indicators */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        <div className="px-4 py-2 rounded-full bg-black/50 backdrop-blur-lg text-white text-sm">
          📸 Ảnh
        </div>
        <div className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-lg text-white text-sm">
          🎥 Video
        </div>
        <div className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-lg text-white text-sm">
          ⚡ Chế độ Pro
        </div>
      </div>
    </div>
  );
}
