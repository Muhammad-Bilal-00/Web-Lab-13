import React from 'react';
import { motion } from 'framer-motion';

const QuestionCard = ({ question, value, onChange }) => {
    const renderInput = () => {
        switch (question.type) {
            case 'slider':
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input 
                            type="range" 
                            className="slider-input"
                            min={question.options.min} 
                            max={question.options.max} 
                            step={question.options.step || 1} 
                            value={value || question.options.min} 
                            onChange={(e) => onChange(question.id, e.target.value)} 
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#94a3b8' }}>
                            <span>{question.options.min}</span>
                            <span style={{ color: '#22d3ee', fontWeight: 600, fontSize: '1.2rem' }}>{value || question.options.min}</span>
                            <span>{question.options.max}</span>
                        </div>
                    </div>
                );
            case 'range':
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input 
                            type="range" 
                            className="slider-input"
                            min={question.options.min} 
                            max={question.options.max} 
                            value={value || question.options.min} 
                            onChange={(e) => onChange(question.id, e.target.value)} 
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#94a3b8' }}>
                             <span>{question.options.min}</span>
                             <span style={{ color: '#22d3ee', fontWeight: 600, fontSize: '1.2rem' }}>{value || question.options.min}</span>
                             <span>{question.options.max}</span>
                        </div>
                    </div>
                );
            case 'mcq':
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {question.options.map(option => (
                            <button 
                                key={option} 
                                className={`option-btn ${value === option ? 'selected' : ''}`}
                                onClick={() => onChange(question.id, option)}
                            >
                                <div style={{ 
                                    width: '12px', 
                                    height: '12px', 
                                    borderRadius: '50%', 
                                    border: `2px solid ${value === option ? '#22d3ee' : 'rgba(255,255,255,0.3)'}`,
                                    background: value === option ? '#22d3ee' : 'transparent'
                                }} />
                                {option}
                            </button>
                        ))}
                    </div>
                );
            case 'emoji-scale':
                return (
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0' }}>
                        {question.options.map((emoji, idx) => (
                            <button 
                                key={idx} 
                                className={`emoji-btn ${value === emoji ? 'selected' : ''}`}
                                onClick={() => onChange(question.id, emoji)}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                );
            case 'image-choice':
                return (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        {question.options.map((opt, idx) => (
                            <button 
                                key={idx} 
                                className={`option-btn ${value === opt.label ? 'selected' : ''}`}
                                onClick={() => onChange(question.id, opt.label)}
                                style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '1rem' }}
                            >
                                <img src={opt.image} alt={opt.label} style={{ width: '60px', height: '60px', borderRadius: '8px', marginBottom: '0.5rem', objectFit: 'cover' }} />
                                <span>{opt.label}</span>
                            </button>
                        ))}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="glass-card question-card"
        >
            <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ 
                    fontSize: '0.75rem', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.1em', 
                    color: '#22d3ee',
                    fontWeight: 800,
                    marginBottom: '0.5rem',
                    display: 'block'
                }}>
                    {question.category}
                </span>
                <h3 style={{ fontSize: '1.5rem', lineHeight: '1.4' }}>{question.text}</h3>
            </div>
            {renderInput()}
        </motion.div>
    );
};

export default QuestionCard;
