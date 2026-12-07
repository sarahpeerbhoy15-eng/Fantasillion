import { useState } from 'react';
import Landing from './components/Landing';
import './App.css';

function App() {
  const [started, setStarted] = useState(false);

  return (
    <main>
      {!started ? (
        <Landing onBegin={() => setStarted(true)} />
      ) : (
        <h2>The game will appear here.</h2>
      )}
    </main>
  );
}

export default App;