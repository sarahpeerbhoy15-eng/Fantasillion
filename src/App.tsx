import { useState } from 'react';
import Landing from './components/Landing';
import questionsData from './data/questions.json';
import type { Question } from './types';
import { findAnswer } from './engine/validator';
import './App.css';

const questions: Question[] = questionsData;

function App() {
  const [started, setStarted] = useState(false);
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit() {
    const match = findAnswer(questions[0], input);
    if (match) {
      setMessage(`${match.name}: ${match.points} points!`);
    } else {
      setMessage('Not a valid answer.');
    }
  }

  return (
    <main>
      {!started ? (
        <Landing onBegin={() => setStarted(true)} />
      ) : (
        <div>
          <h2>{questions[0].prompt}</h2>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={handleSubmit}>Submit</button>
          <p>{message}</p>
        </div>
      )}
    </main>
  );
}

export default App;