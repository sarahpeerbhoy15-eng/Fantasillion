import { useState } from 'react';
import Landing from './components/Landing';
import Game from './components/Game';
import questionsData from './data/questions.json';
import type { Question } from './types';
import './App.css';

const questions: Question[] = questionsData;

function App() {
  const [started, setStarted] = useState(false);

  return (
    <main>
      {!started ? (
        <Landing onBegin={() => setStarted(true)} />
      ) : (
        <Game questions={questions} />
      )}
    </main>
  );
}

export default App;