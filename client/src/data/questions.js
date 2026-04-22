export const questions = [
  // SOCIAL (10)
  { id: 'soc1', category: 'Social', text: 'How often do you engage in meaningful conversations with friends?', type: 'slider', options: { min: 0, max: 10, step: 1 } },
  { id: 'soc2', category: 'Social', text: 'How many close friends do you feel you can rely on?', type: 'range', options: { min: 0, max: 20 } },
  { id: 'soc3', category: 'Social', text: 'Which social setting do you prefer?', type: 'image-choice', options: [
    { label: 'Small groups', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=200&q=80' },
    { label: 'Large parties', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=200&q=80' },
    { label: 'One-on-one', image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=200&q=80' },
    { label: 'Solo', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=200&q=80' }
  ] },
  { id: 'soc4', category: 'Social', text: 'How comfortable are you meeting new people?', type: 'emoji-scale', options: ['😠', '😐', '🙂', '😊', '🤩'] },
  { id: 'soc5', category: 'Social', text: 'Rate your satisfaction with your current social life.', type: 'slider', options: { min: 1, max: 10, step: 1 } },
  { id: 'soc6', category: 'Social', text: 'How often do you volunteer or help others?', type: 'emoji-scale', options: ['😶', '😟', '😐', '😊', '🌟'] },
  { id: 'soc7', category: 'Social', text: 'Do you feel supported by your family?', type: 'slider', options: { min: 1, max: 10 } },
  { id: 'soc8', category: 'Social', text: 'How many social events do you attend per month?', type: 'range', options: { min: 0, max: 15 } },
  { id: 'soc9', category: 'Social', text: 'What is your primary way of communicating?', type: 'mcq', options: ['Texting', 'Calling', 'Face-to-face', 'Video calls'] },
  { id: 'soc10', category: 'Social', text: 'How much do you value your social reputation?', type: 'slider', options: { min:0, max: 100 } },

  // EDUCATIONAL (10)
  { id: 'edu1', category: 'Educational', text: 'How many hours do you spend learning new things weekly?', type: 'range', options: { min: 0, max: 40 } },
  { id: 'edu2', category: 'Educational', text: 'Rate your interest in your current field of study/work.', type: 'slider', options: { min: 1, max: 10 } },
  { id: 'edu3', category: 'Educational', text: 'How do you best absorb information?', type: 'mcq', options: ['Visual', 'Auditory', 'Reading/Writing', 'Kinesthetic'] },
  { id: 'edu4', category: 'Educational', text: 'How often do you read books or academic articles?', type: 'emoji-scale', options: ['🥱', '😐', '📖', '🧠', '📚'] },
  { id: 'edu5', category: 'Educational', text: 'How confident are you in your problem-solving skills?', type: 'slider', options: { min: 1, max: 100 } },
  { id: 'edu6', category: 'Educational', text: 'Rate your academic performance satisfaction.', type: 'slider', options: { min: 1, max: 10 } },
  { id: 'edu7', category: 'Educational', text: 'How often do you seek feedback on your work?', type: 'mcq', options: ['Never', 'Rarely', 'Sometimes', 'Frequently'] },
  { id: 'edu8', category: 'Educational', text: 'How much do you value formal education?', type: 'slider', options: { min: 0, max: 10 } },
  { id: 'edu9', category: 'Educational', text: 'Do you enjoy taking online courses?', type: 'emoji-scale', options: ['😫', '😕', '😐', '🙂', '💻'] },
  { id: 'edu10', category: 'Educational', text: 'How motivated are you to pursue higher certifications?', type: 'range', options: { min: 0, max: 100 } },

  // EMOTIONAL (10)
  { id: 'emo1', category: 'Emotional', text: 'How would you rate your general mood today?', type: 'emoji-scale', options: ['😢', '😔', '😐', '😊', '🤗'] },
  { id: 'emo2', category: 'Emotional', text: 'How well do you manage stress?', type: 'slider', options: { min: 1, max: 10 } },
  { id: 'emo3', category: 'Emotional', text: 'Do you practice mindfulness or meditation?', type: 'image-choice', options: [
    { label: 'Daily', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=200&q=80' },
    { label: 'Weekly', image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=200&q=80' },
    { label: 'Monthly', image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=200&q=80' },
    { label: 'Never', image: 'https://images.unsplash.com/photo-1499209974431-9dac3adaf471?auto=format&fit=crop&w=200&q=80' }
  ] },
  { id: 'emo4', category: 'Emotional', text: 'How often do you feel overwhelmed?', type: 'range', options: { min: 0, max: 10 } },
  { id: 'emo5', category: 'Emotional', text: 'How comfortable are you expressing your feelings?', type: 'slider', options: { min: 0, max: 100 } },
  { id: 'emo6', category: 'Emotional', text: 'Rate your self-esteem level.', type: 'slider', options: { min: 1, max: 10 } },
  { id: 'emo7', category: 'Emotional', text: 'How quickly do you recover from setbacks?', type: 'emoji-scale', options: ['🐌', '🚶', '🏃', '🏎️', '🚀'] },
  { id: 'emo8', category: 'Emotional', text: 'How often do you feel lonely?', type: 'range', options: { min: 0, max: 10 } },
  { id: 'emo9', category: 'Emotional', text: 'Do you feel in control of your emotions?', type: 'slider', options: { min: 1, max: 10 } },
  { id: 'emo10', category: 'Emotional', text: 'How optimistic are you about the future?', type: 'mcq', options: ['Very Pessimistic', 'Pessimistic', 'Neutral', 'Optimistic', 'Very Optimistic'] },

  // CULTURAL (10)
  { id: 'cul1', category: 'Cultural', text: 'How often do you attend cultural events (museums, concerts)?', type: 'range', options: { min: 0, max: 10 } },
  { id: 'cul2', category: 'Cultural', text: 'How many languages do you speak fluently?', type: 'mcq', options: ['1', '2', '3', '4+'] },
  { id: 'cul3', category: 'Cultural', text: 'How important is cultural heritage to you?', type: 'slider', options: { min: 0, max: 100 } },
  { id: 'cul4', category: 'Cultural', text: 'How often do you try food from different cultures?', type: 'emoji-scale', options: ['🤢', '🤨', '😐', '😋', '🍱'] },
  { id: 'cul5', category: 'Cultural', text: 'Rate your knowledge of world history.', type: 'slider', options: { min: 1, max: 10 } },
  { id: 'cul6', category: 'Cultural', text: 'Do you enjoy traveling to explore new cultures?', type: 'emoji-scale', options: ['🏠', '🚇', '🚆', '✈️', '🌍'] },
  { id: 'cul7', category: 'Cultural', text: 'How many foreign films have you watched this year?', type: 'range', options: { min: 0, max: 50 } },
  { id: 'cul8', category: 'Cultural', text: 'Do you follow traditions in your daily life?', type: 'mcq', options: ['Not at all', 'Slightly', 'Moderately', 'Strictly'] },
  { id: 'cul9', category: 'Cultural', text: 'How tolerant are you of different viewpoints?', type: 'slider', options: { min: 1, max: 10 } },
  { id: 'cul10', category: 'Cultural', text: 'How much do you value diversity in your workspace?', type: 'range', options: { min: 0, max: 100 } },

  // DIGITAL/TECH (10)
  { id: 'dig1', category: 'Digital/Tech', text: 'How many hours a day do you spend on digital devices?', type: 'range', options: { min: 0, max: 24 } },
  { id: 'dig2', category: 'Digital/Tech', text: 'Rate your technical skills.', type: 'slider', options: { min: 1, max: 100 } },
  { id: 'dig3', category: 'Digital/Tech', text: 'How often do you upgrade your gadgets?', type: 'mcq', options: ['Every year', 'Every 2-3 years', 'Only when broken', 'Never focus on hardware'] },
  { id: 'dig4', category: 'Digital/Tech', text: 'How do you feel about AI advancements?', type: 'emoji-scale', options: ['😱', '😟', '😐', '🙂', '🤖'] },
  { id: 'dig5', category: 'Digital/Tech', text: 'How much do you rely on social media for news?', type: 'slider', options: { min: 0, max: 10 } },
  { id: 'dig6', category: 'Digital/Tech', text: 'How often do you take "digital detox" breaks?', type: 'mcq', options: ['Never', 'Rarely', 'Sometimes', 'Regularly'] },
  { id: 'dig7', category: 'Digital/Tech', text: 'How confident are you in protecting your online privacy?', type: 'slider', options: { min: 1, max: 10 } },
  { id: 'dig8', category: 'Digital/Tech', text: 'How many smart home devices do you own?', type: 'range', options: { min: 0, max: 20 } },
  { id: 'dig9', category: 'Digital/Tech', text: 'Rate your gaming frequency.', type: 'emoji-scale', options: ['🚫', '🕹️', '🎮', '👾', '🏆'] },
  { id: 'dig10', category: 'Digital/Tech', text: 'How often do you learn new software or coding skills?', type: 'slider', options: { min: 0, max: 100 } },

  // ENVIRONMENTAL (10)
  { id: 'env1', category: 'Environmental', text: 'How often do you recycle?', type: 'emoji-scale', options: ['🗑️', '😐', '♻️', '🌍', '🌿'] },
  { id: 'env2', category: 'Environmental', text: 'How much do you worry about climate change?', type: 'slider', options: { min: 1, max: 10 } },
  { id: 'env3', category: 'Environmental', text: 'Do you prefer sustainable products?', type: 'mcq', options: ['Always', 'Often', 'Sometimes', 'Never'] },
  { id: 'env4', category: 'Environmental', text: 'How many plants do you have in your home?', type: 'range', options: { min: 0, max: 50 } },
  { id: 'env5', category: 'Environmental', text: 'How often do you use public transport or bike?', type: 'slider', options: { min: 0, max: 100 } },
  { id: 'env6', category: 'Environmental', text: 'Rate your effort in reducing plastic waste.', type: 'slider', options: { min: 1, max: 10 } },
  { id: 'env7', category: 'Environmental', text: 'How often do you spend time in nature?', type: 'emoji-scale', options: ['🏙️', '🪨', '🌲', '🏔️', '⛺'] },
  { id: 'env8', category: 'Environmental', text: 'Do you support environmental charities?', type: 'image-choice', options: [
    { label: 'Yes, financially', image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=200&q=80' },
    { label: 'Yes, volunteering', image: 'https://images.unsplash.com/photo-1559027615-cdbd757a3e75?auto=format&fit=crop&w=200&q=80' },
    { label: 'Both', image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=200&q=80' },
    { label: 'No', image: 'https://images.unsplash.com/photo-1550005810-358fe8102a0b?auto=format&fit=crop&w=200&q=80' }
  ] },
  { id: 'env9', category: 'Environmental', text: 'How much do you care about your carbon footprint?', type: 'range', options: { min: 0, max: 100 } },
  { id: 'env10', category: 'Environmental', text: 'How optimistic are you about saving the planet?', type: 'slider', options: { min: 0, max: 10 } },
];
