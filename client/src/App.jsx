import { useState } from 'react'
import axios from 'axios'
import { FileUpload } from './components/FileUpload'
import { ResultCard } from './components/ResultCard'
import { Navbar } from './components/Navbar'
import { ArrowRight, Wind, Sun, Droplets, ScanLine } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const handleUpload = async (file) => {
    setLoading(true);
    setResult(null);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await axios.post('http://localhost:8000/predict', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setTimeout(() => { setResult(response.data); setLoading(false); }, 2000);
    } catch (e) { setLoading(false); console.error(e); }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24 min-h-screen flex flex-col md:flex-row relative overflow-hidden">

        {/* --- LEFT: Green Curve Section --- */}
        <div className="md:w-[55%] relative z-20 flex flex-col justify-center px-8 md:px-24 py-12">
          {/* The Big Green Shape Background */}
          <div className="absolute inset-0 bg-fasal-primary md:clip-hero-curve -z-10" />

          <div className="max-w-xl text-white md:text-white sm:text-gray-900">
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-6xl md:text-8xl font-display font-extrabold leading-tight mb-6"
            >
              YOUR <br />
              CROP <br />
              <span className="text-green-900 md:text-green-800">DOCTOR</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl font-light mb-10 text-green-50 max-w-sm"
            >
              Crop disease detection made easy. Sign up or scan with us today!
            </motion.p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowScanner(true)}
              className="bg-white text-fasal-primary px-8 py-4 rounded-full font-bold text-lg shadow-xl flex items-center gap-3 w-fit"
            >
              Join Us / Scan Now <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* --- RIGHT: Image & Holograms --- */}
        <div className="md:w-[45%] relative h-[50vh] md:h-auto bg-plant-hands bg-cover bg-center">
          <div className="absolute inset-0 bg-black/10" />

          {/* Holographic Overlays */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white/30 rounded-full animate-spin-slow" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-white/20 rounded-full border-dashed animate-spin-slow" style={{ animationDirection: 'reverse' }} />

          {/* Floating Info Icons */}
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-20 right-20 bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/40">
            <Sun className="w-8 h-8 text-yellow-300" />
          </motion.div>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, delay: 1, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-32 left-10 bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/40">
            <Wind className="w-8 h-8 text-blue-200" />
          </motion.div>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, delay: 2, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/3 left-10 bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/40">
            <Droplets className="w-8 h-8 text-cyan-200" />
          </motion.div>
        </div>

        {/* --- SCANNER OVERLAY --- */}
        <AnimatePresence>
          {showScanner && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden"
              >
                <div className="p-6 border-b flex justify-between items-center bg-gray-50">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <ScanLine className="w-5 h-5 text-fasal-primary" /> AI Crop Analysis
                  </h2>
                  <button onClick={() => setShowScanner(false)} className="w-8 h-8 rounded-full bg-gray-200 hover:bg-red-100 hover:text-red-500 font-bold">✕</button>
                </div>

                <div className="p-8">
                  {!result && !loading && <FileUpload onUpload={handleUpload} />}

                  {loading && (
                    <div className="py-20 flex flex-col items-center">
                      <div className="w-16 h-16 border-4 border-fasal-primary border-t-transparent rounded-full animate-spin mb-6" />
                      <h3 className="text-xl font-semibold text-gray-800">Scanning Specimen...</h3>
                    </div>
                  )}

                  {result && <ResultCard result={result} onReset={() => setResult(null)} />}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App
