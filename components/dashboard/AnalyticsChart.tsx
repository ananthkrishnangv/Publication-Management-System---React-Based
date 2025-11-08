import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface AnalyticsChartProps {
    byYearData: { name: string; publications: number }[];
    byTypeData: { name: string; value: number }[];
}

const COLORS = ['#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe', '#e0e7ff', '#eef2ff'];

const AnalyticsChart: React.FC<AnalyticsChartProps> = ({ byYearData, byTypeData }) => {
    const { t } = useTranslation();

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4">{t('publicationsByYear')}</h3>
                <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={byYearData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" fontSize={12} />
                        <YAxis allowDecimals={false} fontSize={12} />
                        <Tooltip />
                        <Legend wrapperStyle={{fontSize: "12px"}}/>
                        <Bar dataKey="publications" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4">{t('publicationsByType')}</h3>
                <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                        <Pie
                            data={byTypeData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            nameKey="name"
                        >
                            {byTypeData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend wrapperStyle={{fontSize: "12px"}}/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default AnalyticsChart;
