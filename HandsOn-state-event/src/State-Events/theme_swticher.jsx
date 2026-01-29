import { useState } from 'react';

function ThemeSwitcher() {
  const [isDark, setIsDark] = useState(false);
  
  return (
    <div style={{
      backgroundColor: isDark ? 'black' : 'white',
      color: isDark ? 'white' : 'black',
      padding: '100px'
    }}>
      <h2>{isDark ? 'Dark' : 'Light'} Theme</h2>
      <button onClick={() => setIsDark(!isDark)}>
        Switch to {isDark ? 'Light' : 'Dark'}
      </button>
    </div>
  );
}

export default ThemeSwitcher;