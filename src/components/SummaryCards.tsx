import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, DollarSign, ShoppingCart, Percent } from 'lucide-react';
import { formatCurrency, formatNumber, formatPercentage } from '../lib/utils';
import type { AnalysisResult } from '../lib/analysis';

interface SummaryCardsProps {
    analysis: AnalysisResult;
}

export default function SummaryCards({ analysis }: SummaryCardsProps) {
    const { summary } = analysis;

    const cards = [
        {
            title: 'Total Revenue',
            value: formatCurrency(summary.totalRevenue),
            icon: DollarSign,
            color: 'from-blue-500 to-cyan-500',
            trend: summary.growthRate,
        },
        {
            title: 'Total Orders',
            value: formatNumber(summary.totalOrders),
            icon: ShoppingCart,
            color: 'from-purple-500 to-pink-500',
            change: `${summary.totalCustomers} customers`,
        },
        {
            title: 'Avg Order Value',
            value: formatCurrency(summary.averageOrderValue),
            icon: Percent,
            color: 'from-green-500 to-emerald-500',
        },
        {
            title: 'Growth Rate',
            value: formatPercentage(summary.growthRate),
            icon: summary.growthRate > 0 ? TrendingUp : summary.growthRate < 0 ? TrendingDown : Minus,
            color: summary.growthRate > 0 ? 'from-green-500 to-teal-500' : 'from-red-500 to-orange-500',
            trend: summary.growthRate,
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, index) => {
                const Icon = card.icon;
                return (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="stat-card group"
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <p className="text-sm text-gray-400 mb-1">{card.title}</p>
                                <p className="text-3xl font-bold mb-2">{card.value}</p>
                                {card.change && (
                                    <p className="text-xs text-gray-500">{card.change}</p>
                                )}
                                {card.trend !== undefined && (
                                    <div className={`flex items-center gap-1 text-sm ${card.trend > 0 ? 'text-green-400' : card.trend < 0 ? 'text-red-400' : 'text-gray-400'
                                        }`}>
                                        <Icon className="w-4 h-4" />
                                        <span>{formatPercentage(Math.abs(card.trend))}</span>
                                    </div>
                                )}
                            </div>
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} group-hover:scale-110 transition-transform`}>
                                <Icon className="w-6 h-6 text-white" />
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
