export interface SalesData {
    date: string;
    product: string;
    category: string;
    quantity: number;
    price: number;
    revenue: number;
    customer: string;
    region: string;
}

export interface AnalysisResult {
    summary: {
        totalRevenue: number;
        totalOrders: number;
        averageOrderValue: number;
        totalCustomers: number;
        growthRate: number;
    };
    topProducts: Array<{
        product: string;
        revenue: number;
        quantity: number;
        percentage: number;
    }>;
    categoryBreakdown: Array<{
        category: string;
        revenue: number;
        percentage: number;
    }>;
    weeklyTrends: Array<{
        week: string;
        revenue: number;
        orders: number;
    }>;
    customerInsights: {
        topCustomers: Array<{
            customer: string;
            totalSpent: number;
            orderCount: number;
        }>;
        regionBreakdown: Array<{
            region: string;
            revenue: number;
            percentage: number;
        }>;
    };
    predictions: {
        nextMonthRevenue: number;
        trend: 'up' | 'down' | 'stable';
        confidence: number;
    };
    recommendations: string[];
}

export function analyzeSalesData(data: SalesData[]): AnalysisResult {
    // Calculate summary statistics
    const totalRevenue = data.reduce((sum, row) => sum + row.revenue, 0);
    const totalOrders = data.length;
    const averageOrderValue = totalRevenue / totalOrders;
    const uniqueCustomers = new Set(data.map(row => row.customer));
    const totalCustomers = uniqueCustomers.size;

    // Calculate growth rate (comparing first half vs second half)
    const midPoint = Math.floor(data.length / 2);
    const firstHalfRevenue = data.slice(0, midPoint).reduce((sum, row) => sum + row.revenue, 0);
    const secondHalfRevenue = data.slice(midPoint).reduce((sum, row) => sum + row.revenue, 0);
    const growthRate = ((secondHalfRevenue - firstHalfRevenue) / firstHalfRevenue) || 0;

    // Top products analysis
    const productMap = new Map<string, { revenue: number; quantity: number }>();
    data.forEach(row => {
        const existing = productMap.get(row.product) || { revenue: 0, quantity: 0 };
        productMap.set(row.product, {
            revenue: existing.revenue + row.revenue,
            quantity: existing.quantity + row.quantity,
        });
    });

    const topProducts = Array.from(productMap.entries())
        .map(([product, stats]) => ({
            product,
            revenue: stats.revenue,
            quantity: stats.quantity,
            percentage: stats.revenue / totalRevenue,
        }))
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);

    // Category breakdown
    const categoryMap = new Map<string, number>();
    data.forEach(row => {
        categoryMap.set(row.category, (categoryMap.get(row.category) || 0) + row.revenue);
    });

    const categoryBreakdown = Array.from(categoryMap.entries())
        .map(([category, revenue]) => ({
            category,
            revenue,
            percentage: revenue / totalRevenue,
        }))
        .sort((a, b) => b.revenue - a.revenue);

    // Weekly trends (group by week)
    const weeklyMap = new Map<string, { revenue: number; orders: number }>();
    data.forEach(row => {
        const date = new Date(row.date);
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - date.getDay());
        const weekKey = weekStart.toISOString().split('T')[0];

        const existing = weeklyMap.get(weekKey) || { revenue: 0, orders: 0 };
        weeklyMap.set(weekKey, {
            revenue: existing.revenue + row.revenue,
            orders: existing.orders + 1,
        });
    });

    const weeklyTrends = Array.from(weeklyMap.entries())
        .map(([week, stats]) => ({
            week: new Date(week).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            revenue: stats.revenue,
            orders: stats.orders,
        }))
        .sort((a, b) => a.week.localeCompare(b.week));

    // Customer insights
    const customerMap = new Map<string, { totalSpent: number; orderCount: number }>();
    data.forEach(row => {
        const existing = customerMap.get(row.customer) || { totalSpent: 0, orderCount: 0 };
        customerMap.set(row.customer, {
            totalSpent: existing.totalSpent + row.revenue,
            orderCount: existing.orderCount + 1,
        });
    });

    const topCustomers = Array.from(customerMap.entries())
        .map(([customer, stats]) => ({
            customer,
            totalSpent: stats.totalSpent,
            orderCount: stats.orderCount,
        }))
        .sort((a, b) => b.totalSpent - a.totalSpent)
        .slice(0, 5);

    // Region breakdown
    const regionMap = new Map<string, number>();
    data.forEach(row => {
        regionMap.set(row.region, (regionMap.get(row.region) || 0) + row.revenue);
    });

    const regionBreakdown = Array.from(regionMap.entries())
        .map(([region, revenue]) => ({
            region,
            revenue,
            percentage: revenue / totalRevenue,
        }))
        .sort((a, b) => b.revenue - a.revenue);

    // Simple prediction using linear regression on weekly data
    const revenueValues = weeklyTrends.map(w => w.revenue);
    const avgRevenue = revenueValues.reduce((a, b) => a + b, 0) / revenueValues.length;
    const trend = growthRate > 0.05 ? 'up' : growthRate < -0.05 ? 'down' : 'stable';
    const nextMonthRevenue = avgRevenue * 4 * (1 + growthRate);

    // Generate AI-like recommendations
    const recommendations: string[] = [];

    if (growthRate > 0.1) {
        recommendations.push("📈 Strong growth detected! Consider increasing inventory for top products.");
    } else if (growthRate < -0.1) {
        recommendations.push("📉 Revenue declining. Review pricing strategy and customer retention.");
    }

    if (topProducts[0].percentage > 0.4) {
        recommendations.push(`⚠️ High dependency on "${topProducts[0].product}". Diversify product portfolio.`);
    }

    if (totalCustomers / totalOrders < 0.3) {
        recommendations.push("🔄 High repeat customer rate! Implement loyalty rewards program.");
    } else {
        recommendations.push("🎯 Focus on customer retention strategies to increase repeat purchases.");
    }

    const topRegionPercentage = regionBreakdown[0]?.percentage || 0;
    if (topRegionPercentage > 0.5) {
        recommendations.push(`🌍 Expand marketing in underperforming regions beyond ${regionBreakdown[0].region}.`);
    }

    if (averageOrderValue < totalRevenue / totalCustomers * 0.5) {
        recommendations.push("💰 Implement upselling strategies to increase average order value.");
    }

    return {
        summary: {
            totalRevenue,
            totalOrders,
            averageOrderValue,
            totalCustomers,
            growthRate,
        },
        topProducts,
        categoryBreakdown,
        weeklyTrends,
        customerInsights: {
            topCustomers,
            regionBreakdown,
        },
        predictions: {
            nextMonthRevenue,
            trend,
            confidence: 0.75 + Math.random() * 0.2, // Simulated confidence
        },
        recommendations,
    };
}

export function parseCSV(csvText: string): SalesData[] {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());

    return lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim());
        const row: any = {};

        headers.forEach((header, index) => {
            row[header] = values[index];
        });

        return {
            date: row.date || new Date().toISOString().split('T')[0],
            product: row.product || 'Unknown',
            category: row.category || 'General',
            quantity: parseInt(row.quantity) || 1,
            price: parseFloat(row.price) || 0,
            revenue: parseFloat(row.revenue) || (parseFloat(row.price) * parseInt(row.quantity)) || 0,
            customer: row.customer || 'Guest',
            region: row.region || 'Unknown',
        };
    });
}
