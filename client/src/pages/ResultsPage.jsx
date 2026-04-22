import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import api from '../api/axios';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { Loader2, Award, Zap, Heart, BookOpen, Globe, Cpu, Leaf, Activity } from 'lucide-react';

const ResultsPage = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const res = await api.get('/survey/me');
                processData(res.data.data.answers);
            } catch (err) {
                console.error('Failed to fetch results', err);
            } finally {
                setLoading(false);
            }
        };
        fetchResults();
    }, []);

    const processData = (answers) => {
        const categories = {
            Social: { score: 0, count: 0, icon: <Zap size={20} /> },
            Educational: { score: 0, count: 0, icon: <BookOpen size={20} /> },
            Emotional: { score: 0, count: 0, icon: <Heart size={20} /> },
            Cultural: { score: 0, count: 0, icon: <Globe size={20} /> },
            'Digital/Tech': { score: 0, count: 0, icon: <Cpu size={20} /> },
            Environmental: { score: 0, count: 0, icon: <Leaf size={20} /> },
        };

        // Note: This is an illustrative simplified scoring
        // In a real app, we'd map options to numeric values
        // For sliders/ranges, we already have numbers. For MCQs/Emojis, we'll map.
        
        const emojiMap = { '😢': 1, '😔': 2, '😐': 3, '😊': 4, '🤗': 5, '😠': 1, '🙂': 4, '🤩': 5, '😫': 1, '😕': 2, '💻': 5, '😶': 1, '😟': 2, '🌟': 5, '🥱': 1, '📖': 3, '🧠': 4, '📚': 5, '🐌': 1, '🚶': 2, '🏃': 3, '🏎️': 4, '🚀': 5, '🤢': 1, '🤨': 2, '😋': 4, '🍱': 5, '🏠': 1, '🚇': 2, '🚆': 3, '✈️': 4, '🌍': 5, '😱': 1, '🤖': 5, '🚫': 1, '🕹️': 2, '🎮': 3, '👾': 4, '🏆': 5, '🗑️': 1, '♻️': 3, '🌿': 5, '🏙️': 1, '🪨': 2, '🌲': 3, '🏔️': 4, '⛺': 5 };

        Object.entries(answers).forEach(([id, value]) => {
            // Find category
            const categoryName = id.startsWith('soc') ? 'Social' :
                               id.startsWith('edu') ? 'Educational' :
                               id.startsWith('emo') ? 'Emotional' :
                               id.startsWith('cul') ? 'Cultural' :
                               id.startsWith('dig') ? 'Digital/Tech' :
                               id.startsWith('env') ? 'Environmental' : '';
            
            if (categoryName) {
                let numericValue = 0;
                if (typeof value === 'number' || !isNaN(value)) {
                    numericValue = parseFloat(value);
                } else if (emojiMap[value]) {
                    numericValue = (emojiMap[value] / 5) * 100;
                } else {
                    // MCQ logic - just assign randomish high value for now
                    numericValue = 75; 
                }
                
                categories[categoryName].score += numericValue;
                categories[categoryName].count += 1;
            }
        });

        const chartData = Object.entries(categories).map(([name, info]) => ({
            subject: name,
            A: info.count > 0 ? Math.round(info.score / info.count) : 0,
            fullMark: 100,
        }));

        setData(chartData);
    };

    if (loading) return (
        <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' }}>
            <Loader2 className="animate-spin" size={48} color="#22d3ee" />
        </div>
    );

    if (!data) return (
        <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' }}>
            <h1>No data found. Please complete the survey first.</h1>
        </div>
    );

    return (
        <div style={{ minHeight: '100vh', background: '#0f172a' }}>
            <Header />
            
            <main style={{ maxWidth: '1000px', margin: '2rem auto', padding: '0 1rem 5rem 1rem' }}>
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card"
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <Award size={64} color="#fcb045" style={{ margin: '0 auto 1rem' }} />
                    <h1 style={{ fontSize: '3rem' }}>Your Life Pulse</h1>
                    <p style={{ fontSize: '1.2rem' }}>A deep dive into your current lifestyle and mindset.</p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card"
                        style={{ height: '450px' }}
                    >
                        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Zap size={24} color="#22d3ee" /> Aspect Distribution
                        </h2>
                        <ResponsiveContainer width="100%" height="90%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar
                                    name="Score"
                                    dataKey="A"
                                    stroke="#22d3ee"
                                    fill="#22d3ee"
                                    fillOpacity={0.5}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card"
                        style={{ height: '450px' }}
                    >
                        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Activity size={24} color="#fd1d1d" /> Score Summary
                        </h2>
                        <ResponsiveContainer width="100%" height="90%">
                            <BarChart data={data} layout="vertical">
                                <XAxis type="number" hide domain={[0, 100]} />
                                <YAxis dataKey="subject" type="category" width={100} tick={{ fill: '#f8fafc', fontSize: 11 }} />
                                <Tooltip 
                                    contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#22d3ee' }}
                                />
                                <Bar dataKey="A" radius={[0, 4, 4, 0]}>
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#833ab4' : '#22d3ee'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </motion.div>
                </div>

                <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                    {data.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-card"
                            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}
                        >
                            <h3 style={{ fontSize: '1rem', color: '#94a3b8' }}>{item.subject}</h3>
                            <div style={{ fontSize: '3rem', fontWeight: 800, color: '#f8fafc' }}>{item.A}%</div>
                            <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                                <div style={{ width: `${item.A}%`, height: '100%', background: '#22d3ee' }} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default ResultsPage;
