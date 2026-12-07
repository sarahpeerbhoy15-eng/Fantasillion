
import { useState } from 'react';
import Landing from './components/Landing';
import './App.css';
import questionsData from './data/questions.json';
import type { Question } from './types';

function App() {
  const [started, setStarted] = useState(false);
  const questions: Question[] = questionsData;

  return (
    <main>
      {!started ? (
        <Landing onBegin={() => setStarted(true)} />
      ) : (
        <h2>{questions[0].prompt}</h2>
      )}
    </main>
  );
}

export default App;