
import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { getAnalyticsData } from '../services/mockApiService';
import { getUsers } from '../services/userService';
import Spinner from '../components/common/Spinner';
import DashboardCard from '../components/dashboard/DashboardCard';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { useNotification } from '../hooks/useNotification';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#a4de6c', '#d0ed57', '#ffc658'];

const AnalyticsPage: React.FC = () => {
    const { t } = useTranslation();
    const showNotification = useNotification();
    const [loading, setLoading] = useState(true);
    const [analytics, setAnalytics] = useState<any>(null);
    const [totalUsers, setTotalUsers] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [analyticsData, usersData] = await Promise.all([
                    getAnalyticsData(),
                    getUsers(),
                ]);
                setAnalytics(analyticsData);
                setTotalUsers(usersData.length);
            } catch (error) {
                console.error("Failed to fetch analytics data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleShare = () => {
        const url = `${window.location.origin}?page=analytics&shared=true`;
        navigator.clipboard.writeText(url);
        showNotification(t('shareSuccess'), 'success');
    };

    if (loading || !analytics) {
        return <div className="flex justify-center items-center h-full pt-20"><Spinner /></div>;
    }

    return (
        <div className="container mx-auto">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-4">
                 <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{t('analyticsDashboard')}</h1>
                 <Button onClick={handleShare} variant="secondary">{t('share')}</Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <DashboardCard icon="total" title={t('totalPublications')} value={analytics.summary.total} />
                <DashboardCard icon="users" title={t('totalUsers')} value={totalUsers} />
                <DashboardCard icon="accepted" title={t('accepted')} value={analytics.summary.accepted} />
                <DashboardCard icon="rejected" title={t('rejected')} value={analytics.summary.rejected} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="p-6">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">{t('submissionTrend')}</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={analytics.submissionTrend} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false}/>
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="submissions" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
                 <Card className="p-6">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">{t('publicationStatusDistribution')}</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={analytics.byStatus}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={110}
                                fill="#8884d8"
                                dataKey="value"
                                nameKey="name"
                            >
                                {analytics.byStatus.map((entry: any, index: number) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
                 <Card className="p-6 lg:col-span-2">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">{t('publicationsByYear')}</h2>
                    <ResponsiveContainer width="100%" height={300}>
                         <BarChart data={analytics.byYear} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="publications" radius={[4, 4, 0, 0]}>
                               {analytics.byYear.map((entry: any, index: number) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>
        </div>
    );
};

export default AnalyticsPage;