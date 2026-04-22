import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import QuestionCard from '../components/QuestionCard';
import { questions } from '../data/questions';
import api from '../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Send, CheckCircle, Loader2 } from 'lucide-react';

const SurveyPage = () => {
    const [currentPage, setCurrentPage] = useState(0);
    const [answers, setAnswers] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const navigate = useNavigate();
    const doodleRef = useRef(null);

    const questionsPerPage = 10;
    const totalPages = Math.ceil(questions.length / questionsPerPage);
    const startIndex = currentPage * questionsPerPage;
    const currentQuestions = questions.slice(startIndex, startIndex + questionsPerPage);

    const handleAnswerChange = (id, value) => {
        setAnswers(prev => ({ ...prev, [id]: value }));
    };

    const nextPage = () => {
        if (currentPage < totalPages - 1) {
            setCurrentPage(currentPage + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (doodleRef.current) doodleRef.current.update();
        }
    };

    const prevPage = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (doodleRef.current) doodleRef.current.update();
        }
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        try {
            await api.post('/survey/submit', { answers });
            setShowSuccess(true);
            setTimeout(() => {
                navigate('/results');
            }, 2500);
        } catch (err) {
            console.error('Submission failed', err);
            alert('Failed to submit survey. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const progress = (Object.keys(answers).length / questions.length) * 100;

    return (
        <div style={{ position: 'relative', minHeight: '100vh' }}>
            <div className="progress-container">
                <div className="progress-bar" style={{ width: `${progress}%` }} />
            </div>

            <Header />

            <div style={{ width: '100%', height: '150px', overflow: 'hidden', position: 'relative', marginBottom: '2rem' }}>
                 <css-doodle ref={doodleRef} style={{ width: '100%', height: '100%' }}>
                    {`
                    :doodle {
                        @grid: 20x1 / 100% 100%;
                    }
                    @place-cell: center;
                    @size: 100%;
                    background: @m(2, (
                        linear-gradient(@rand(360deg), 
                        @p(#833ab4, #fd1d1d, #fcb045, #22d3ee), 
                        transparent)
                    ));
                    opacity: 0.2;
                    clip-path: @shape(
                        points: 100;
                        r: @r(0.5, 1);
                    );
                    `}
                </css-doodle>
                <div style={{ 
                    position: 'absolute', 
                    top: 0, left: 0, width: '100%', height: '100%', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'linear-gradient(transparent, var(--bg-dark))'
                }}>
                    <h1 style={{ fontSize: '3rem', opacity: 0.8 }}>Section {currentPage + 1}</h1>
                </div>
            </div>

            <main style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1rem 10rem 1rem' }}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentPage}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4 }}
                    >
                        {currentQuestions.map(q => (
                            <QuestionCard 
                                key={q.id} 
                                question={q} 
                                value={answers[q.id]} 
                                onChange={handleAnswerChange} 
                            />
                        ))}
                    </motion.div>
                </AnimatePresence>

                <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    marginTop: '4rem',
                    position: 'sticky',
                    bottom: '2rem',
                    background: 'rgba(15, 23, 42, 0.8)',
                    backdropFilter: 'blur(8px)',
                    padding: '1rem',
                    borderRadius: '20px',
                    border: '1px solid var(--glass-border)',
                    zIndex: 100
                }}>
                    <button 
                        className="btn-outline" 
                        onClick={prevPage} 
                        disabled={currentPage === 0}
                        style={{ opacity: currentPage === 0 ? 0.3 : 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <ChevronLeft size={20} /> Previous
                    </button>

                    {currentPage === totalPages - 1 ? (
                        <button 
                            className="btn-primary" 
                            onClick={handleSubmit} 
                            disabled={submitting}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 2.5rem' }}
                        >
                            {submitting ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                            {submitting ? 'Submitting...' : 'Submit Survey'}
                        </button>
                    ) : (
                        <button 
                            className="btn-primary" 
                            onClick={nextPage}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            Next <ChevronRight size={20} />
                        </button>
                    )}
                </div>
            </main>

            <AnimatePresence>
                {showSuccess && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ 
                            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
                            background: 'rgba(15, 23, 42, 0.95)', zIndex: 2000,
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0.5, rotate: -20 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', damping: 10 }}
                        >
                            <CheckCircle size={100} color="#22d3ee" />
                        </motion.div>
                        <h1 style={{ fontSize: '3rem', marginTop: '2rem', textAlign: 'center' }}>Thank you for submitting!</h1>
                        <p style={{ fontSize: '1.2rem', marginTop: '1rem' }}>Your results are being processed...</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SurveyPage;
