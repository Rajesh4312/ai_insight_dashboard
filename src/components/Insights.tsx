import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, CheckCircle } from 'lucide-react';
import type { AnalysisResult } from '../lib/analysis';
import { formatCurrency, formatPercentage } from '../lib/utils';

interface InsightsProps {
    analysis: AnalysisResult;
}

export default function Insights({ analysis }: InsightsProps) {
    const { predictions, recommendations, customerInsights } = analysis;

    return (
        <div className="space-y-6">
            {/* AI Prediction Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-6 glow"
            >
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold gradient-text">AI Revenue Prediction</h3>
                        <p className="text-sm text-gray-400">Next month forecast</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="glass-card p-4">
                        <p className="text-sm text-gray-400 mb-1">Predicted Revenue</p>
                        <p className="text-2xl font-bold text-green-400">{formatCurrency(predictions.nextMonthRevenue)}</p>
                    </div>
                    <div className="glass-card p-4">
                        <p className="text-sm text-gray-400 mb-1">Trend</p>
                        <div className="flex items-center gap-2">
                            <TrendingUp className={`w-5 h-5 ${predictions.trend === 'up' ? 'text-green-400' :
                                predictions.trend === 'down' ? 'text-red-400' : 'text-gray-400'
                                }`} />
                            <p className="text-2xl font-bold capitalize">{predictions.trend}</p>
                        </div>
                    </div>
                    <div className="glass-card p-4">
                        <p className="text-sm text-gray-400 mb-1">Confidence</p>
                        <p className="text-2xl font-bold text-blue-400">{formatPercentage(predictions.confidence)}</p>
                    </div>
                </div>
            </motion.div>

            {/* AI Recommendations */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-6"
            >
                <h3 className="text-xl font-bold mb-4 gradient-text">AI Recommendations</h3>
                <div className="space-y-3">
                    {recommendations.map((rec, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * index }}
                            className="flex items-start gap-3 glass-card p-4 hover:bg-white/10 transition-all"
                        >
                            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                            <p className="text-gray-200">{rec}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Customer Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card p-6"
                >
                    <h3 className="text-xl font-bold mb-4 gradient-text">Top Customers</h3>
                    <div className="space-y-3">
                        {customerInsights.topCustomers.map((customer, index) => (
                            <div key={index} className="flex items-center justify-between glass-card p-3">
                                <div>
                                    <p className="font-semibold">{customer.customer}</p>
                                    <p className="text-sm text-gray-400">{customer.orderCount} orders</p>
                                </div>
                                <p className="text-lg font-bold text-green-400">
                                    {formatCurrency(customer.totalSpent)}
                                </p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass-card p-6"
                >
                    <h3 className="text-xl font-bold mb-4 gradient-text">Regional Performance</h3>
                    <div className="space-y-3">
                        {customerInsights.regionBreakdown.map((region, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <p className="font-semibold">{region.region}</p>
                                    <p className="text-sm text-gray-400">{formatPercentage(region.percentage)}</p>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${region.percentage * 100}%` }}
                                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                                    />
                                </div>
                                <p className="text-sm text-gray-400">{formatCurrency(region.revenue)}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
