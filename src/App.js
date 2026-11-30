import './App.css';
import { useGame } from './context/GameContext';
import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Titlepage from './pages/TitlePage';
import GamePage from './pages/GamePage';

function App() {
  const { playSfx } = useGame();

  useEffect(() => {
      function handleClick(e) {
          if (e.target.closest(".Button")) {
              playSfx();
          }
      }
      document.addEventListener("click", handleClick);
      return () => document.removeEventListener("click", handleClick);
  }, [playSfx]);

  return (
    <Routes>
      <Route path='/' element={<Titlepage/>} />
      <Route path='/game' element={<GamePage/>}/>
    </Routes>
  );

  // const {currentSceneId} = useGame();

  // if (!currentSceneId) return <Titlepage />;
  // return <GamePage />;

  // return (
  //   <div className="App"></div>
  // );
}

export default App;
