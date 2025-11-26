import { useState, useCallback } from 'react';
import { Upload, FileSpreadsheet, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Papa from 'papaparse';
import { parseCSV, type SalesData } from '../lib/analysis';

interface FileUploadProps {
    onDataLoaded: (data: SalesData[]) => void;
}

export default function FileUpload({ onDataLoaded }: FileUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleFile = useCallback((file: File) => {
        if (!file.name.endsWith('.csv') && !file.name.endsWith('.xlsx')) {
            alert('Please upload a CSV or Excel file');
            return;
        }

        setIsProcessing(true);
        setFileName(file.name);

        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target?.result as string;

            // Parse CSV
            Papa.parse(text, {
                complete: (results) => {
                    try {
                        const csvText = results.data.map((row: any) =>
                            Array.isArray(row) ? row.join(',') : Object.values(row).join(',')
                        ).join('\n');

                        const parsedData = parseCSV(csvText);
                        onDataLoaded(parsedData);
                        setIsProcessing(false);
                    } catch (error) {
                        console.error('Error parsing data:', error);
                        alert('Error parsing file. Please check the format.');
                        setIsProcessing(false);
                    }
                },
                error: (error: any) => {
                    console.error('Error reading file:', error);
                    alert('Error reading file');
                    setIsProcessing(false);
                }
            });
        };

        reader.readAsText(file);
    }, [onDataLoaded]);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
    }, [handleFile]);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    }, [handleFile]);

    const handleClear = useCallback(() => {
        setFileName(null);
        onDataLoaded([]);
    }, [onDataLoaded]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl mx-auto"
        >
            <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`
          relative glass-card p-12 text-center cursor-pointer
          transition-all duration-300 border-2 border-dashed
          ${isDragging ? 'border-purple-500 bg-purple-500/10 scale-105' : 'border-white/20'}
          ${isProcessing ? 'opacity-50 pointer-events-none' : ''}
        `}
            >
                <input
                    type="file"
                    accept=".csv,.xlsx"
                    onChange={handleFileInput}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={isProcessing}
                />

                <AnimatePresence mode="wait">
                    {fileName ? (
                        <motion.div
                            key="file-info"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="space-y-4"
                        >
                            <div className="flex items-center justify-center gap-3">
                                <FileSpreadsheet className="w-12 h-12 text-green-400" />
                                <div className="text-left">
                                    <p className="font-semibold text-lg">{fileName}</p>
                                    <p className="text-sm text-gray-400">File uploaded successfully</p>
                                </div>
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleClear();
                                }}
                                className="btn-secondary inline-flex items-center gap-2"
                            >
                                <X className="w-4 h-4" />
                                Clear & Upload New
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="upload-prompt"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="space-y-4"
                        >
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <Upload className="w-16 h-16 mx-auto text-purple-400" />
                            </motion.div>
                            <div>
                                <h3 className="text-2xl font-bold gradient-text mb-2">
                                    Upload Your Business Data
                                </h3>
                                <p className="text-gray-400">
                                    Drag & drop your CSV or Excel file here, or click to browse
                                </p>
                            </div>
                            <div className="flex gap-2 justify-center text-sm text-gray-500">
                                <span className="px-3 py-1 glass-card rounded-full">CSV</span>
                                <span className="px-3 py-1 glass-card rounded-full">XLSX</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {isProcessing && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 flex items-center justify-center glass-card rounded-2xl"
                    >
                        <div className="text-center">
                            <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                            <p className="text-lg font-semibold">Processing your data...</p>
                        </div>
                    </motion.div>
                )}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-6 text-center text-sm text-gray-400"
            >
                <p>Expected columns: Date, Product, Category, Quantity, Price, Revenue, Customer, Region</p>
            </motion.div>
        </motion.div>
    );
}
