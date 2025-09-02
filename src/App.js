import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [content, setContent] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedChapter, setSelectedChapter] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');

  useEffect(() => {
    // Fetch all content
    fetch('http://localhost:3000/content')
      .then(res => res.json())
      .then(data => setContent(data))
      .catch(err => console.error(err));
  }, []);

  const handleSelect = (subject, chapter, topic) => {
    setSelectedSubject(subject);
    setSelectedChapter(chapter);
    setSelectedTopic(topic);
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <div className="w-1/4 bg-white p-4 shadow">
        <h2 className="text-xl font-bold mb-4">Subjects</h2>
        {content && content.subjects.map(subj => (
          <div key={subj.name}>
            <h3 className="font-semibold cursor-pointer" onClick={() => setSelectedSubject(subj.name)}>{subj.name}</h3>
            {selectedSubject === subj.name && subj.chapters.map(chap => (
              <div key={chap.name} className="ml-4">
                <h4 className="cursor-pointer" onClick={() => setSelectedChapter(chap.name)}>{chap.name}</h4>
                {selectedChapter === chap.name && chap.topics.map(topic => (
                  <p key={topic.title} className="ml-4 cursor-pointer" onClick={() => handleSelect(subj.name, chap.name, topic.title)}>{topic.title}</p>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="w-3/4 p-4">
        {selectedTopic && (
          <div>
            <h1 className="text-2xl font-bold mb-4">{selectedTopic}</h1>
            <p className="mb-4">{/* Display content */}</p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => speakText('Content text here')}>Read Aloud</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
