
import { useState } from 'react';
import { ThemedButton } from './components/ThemedButton';
import { withTheme } from './hoc/withTheme';
import type { ThemeType } from './types';
import './App.css';

const ThemedButtonWithTheme = withTheme(ThemedButton);

function App() {
  const [theme, setTheme] = useState<ThemeType>('light');

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app-container">
      <div className="controls-row">
        <button className="theme-toggle-btn" onClick={toggleTheme}>
          Переключить тему (сейчас: {theme})
        </button>

        <ThemedButtonWithTheme
          theme={theme}
          onClick={() => alert('Кнопка нажата!')}
        >
          Кнопка с темой
        </ThemedButtonWithTheme>
      </div>
    </div>
  );
}

export default App;
