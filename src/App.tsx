import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Upload, BarChart3, Sparkles } from 'lucide-react';
import FileUpload from './components/FileUpload';
import SummaryCards from './components/SummaryCards';
import Charts from './components/Charts';
import Insights from './components/Insights';
import { analyzeSalesData, type SalesData, type AnalysisResult } from './lib/analysis';
import './index.css';

function App() {
  const [salesData, setSalesData] = useState<SalesData[]>([]);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleDataLoaded = (data: SalesData[]) => {
    setSalesData(data);

    if (data.length > 0) {
      setIsAnalyzing(true);

      // Simulate AI processing delay for better UX
      setTimeout(() => {
        const result = analyzeSalesData(data);
        setAnalysis(result);
        setIsAnalyzing(false);
      }, 1500);
    } else {
      setAnalysis(null);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="p-4 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 glow"
          >
            <Brain className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-bold gradient-text">
            AI Business Insights
          </h1>
        </div>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Upload your business data and let AI analyze it to provide actionable insights,
          predictions, and recommendations to grow your business
        </p>
      </motion.header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto space-y-8">
        {/* File Upload Section */}
        <section>
          <FileUpload onDataLoaded={handleDataLoaded} />
        </section>

        {/* Loading State */}
        <AnimatePresence>
          {isAnalyzing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card p-12 text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 mx-auto mb-6"
              >
                <Sparkles className="w-16 h-16 text-purple-400" />
              </motion.div>
              <h2 className="text-2xl font-bold gradient-text mb-2">
                AI is Analyzing Your Data...
              </h2>
              <p className="text-gray-400">
                Processing {salesData.length} records to generate insights
              </p>
              <div className="mt-6 flex gap-2 justify-center">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    className="w-3 h-3 rounded-full bg-purple-500"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Analysis Results */}
        <AnimatePresence>
          {analysis && !isAnalyzing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Summary Cards */}
              <section>
                <SummaryCards analysis={analysis} />
              </section>

              {/* Charts */}
              <section>
                <Charts analysis={analysis} />
              </section>

              {/* Insights & Recommendations */}
              <section>
                <Insights analysis={analysis} />
              </section>

              {/* Footer CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-card p-8 text-center"
              >
                <h3 className="text-2xl font-bold gradient-text mb-2">
                  Ready to Grow Your Business?
                </h3>
                <p className="text-gray-400 mb-6">
                  Upload new data anytime to get fresh insights and track your progress
                </p>
                <button className="btn-primary inline-flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload New Data
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!analysis && !isAnalyzing && salesData.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card p-12 text-center"
          >
            <BarChart3 className="w-16 h-16 mx-auto mb-4 text-purple-400 opacity-50" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              No Data Yet
            </h3>
            <p className="text-gray-500">
              Upload your business data to see AI-powered insights
            </p>
          </motion.div>
        )}
      </div>

      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/4 -left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        />
      </div>
    </div>
  );
}

export default App;
