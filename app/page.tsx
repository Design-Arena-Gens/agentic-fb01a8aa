'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState(5);
  const [style, setStyle] = useState('cinematic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const styles = [
    { id: 'cinematic', name: 'Cinématographique', desc: 'Style cinéma professionnel' },
    { id: 'noir', name: 'Film Noir', desc: 'Noir et blanc dramatique' },
    { id: 'scifi', name: 'Science-Fiction', desc: 'Futuriste et technologique' },
    { id: 'fantasy', name: 'Fantasy', desc: 'Magique et épique' },
    { id: 'documentary', name: 'Documentaire', desc: 'Réaliste et naturel' },
    { id: 'thriller', name: 'Thriller', desc: 'Suspense et tension' },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setProgress(0);
    setGeneratedVideo(null);

    // Simulate video generation progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    // Simulate API call
    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);

      // Create a demo video element
      const canvas = document.createElement('canvas');
      canvas.width = 1920;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d')!;

      // Create cinematic gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#1a1a2e');
      gradient.addColorStop(0.5, '#16213e');
      gradient.addColorStop(1, '#0f3460');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add cinematic text
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 80px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(prompt.substring(0, 50), canvas.width / 2, canvas.height / 2);

      ctx.font = '40px Arial';
      ctx.fillStyle = '#e94560';
      ctx.fillText(`Style: ${styles.find(s => s.id === style)?.name}`, canvas.width / 2, canvas.height / 2 + 80);

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          setGeneratedVideo(url);
        }
        setIsGenerating(false);
      });
    }, 5000);
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Générateur de Vidéo Cinématographique
          </h1>
          <p className="text-xl text-gray-400">
            Créez des vidéos cinématographiques époustouflantes avec l&apos;IA
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gray-900/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-800"
          >
            <h2 className="text-2xl font-bold mb-6">Paramètres</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Description de la scène
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Décrivez votre scène cinématographique..."
                  className="w-full h-32 px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Durée: {duration} secondes
                </label>
                <input
                  type="range"
                  min="3"
                  max="30"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">
                  Style cinématographique
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {styles.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setStyle(s.id)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        style === s.id
                          ? 'border-purple-500 bg-purple-500/20'
                          : 'border-gray-700 bg-gray-800/30 hover:border-gray-600'
                      }`}
                    >
                      <div className="font-semibold">{s.name}</div>
                      <div className="text-xs text-gray-400">{s.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-bold text-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isGenerating ? 'Génération en cours...' : 'Générer la vidéo'}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gray-900/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-800"
          >
            <h2 className="text-2xl font-bold mb-6">Aperçu</h2>

            <div className="aspect-video bg-gray-800/50 rounded-lg flex items-center justify-center relative overflow-hidden">
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div
                    key="generating"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full flex flex-col items-center justify-center p-8"
                  >
                    <div className="w-full max-w-md">
                      <div className="mb-4 text-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="inline-block"
                        >
                          <svg className="w-16 h-16 text-purple-500" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                        </motion.div>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                      <div className="text-center mt-4 text-gray-400">
                        {progress}% - Génération de votre vidéo cinématographique...
                      </div>
                    </div>
                  </motion.div>
                ) : generatedVideo ? (
                  <motion.div
                    key="video"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full"
                  >
                    <img
                      src={generatedVideo}
                      alt="Generated cinematic frame"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-gray-500 text-center p-8"
                  >
                    <svg className="w-24 h-24 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <p className="text-lg">Votre vidéo apparaîtra ici</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {generatedVideo && !isGenerating && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 space-y-3"
              >
                <button className="w-full py-3 bg-green-600 rounded-lg font-semibold hover:bg-green-700 transition-all">
                  Télécharger la vidéo
                </button>
                <button className="w-full py-3 bg-gray-700 rounded-lg font-semibold hover:bg-gray-600 transition-all">
                  Partager
                </button>
              </motion.div>
            )}

            <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <h3 className="font-semibold mb-2 text-blue-400">💡 Conseils</h3>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Soyez précis dans votre description</li>
                <li>• Incluez l&apos;ambiance et l&apos;éclairage souhaités</li>
                <li>• Mentionnez les mouvements de caméra</li>
                <li>• Décrivez les couleurs et l&apos;atmosphère</li>
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-gray-900/50 backdrop-blur-lg rounded-xl p-6 border border-gray-800">
            <div className="text-3xl mb-3">🎬</div>
            <h3 className="text-xl font-bold mb-2">Qualité Professionnelle</h3>
            <p className="text-gray-400">Résolution 4K avec post-traitement cinématographique</p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-lg rounded-xl p-6 border border-gray-800">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="text-xl font-bold mb-2">Génération Rapide</h3>
            <p className="text-gray-400">Créez vos vidéos en quelques secondes</p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-lg rounded-xl p-6 border border-gray-800">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="text-xl font-bold mb-2">Styles Variés</h3>
            <p className="text-gray-400">Multiples styles cinématographiques disponibles</p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
