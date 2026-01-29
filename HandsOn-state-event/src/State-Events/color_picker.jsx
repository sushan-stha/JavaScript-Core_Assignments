import { useState } from 'react';

function ColorPicker() {
  const colors = ['red', 'blue', 'green', 'yellow', 'purple'];
  const [color, setColor] = useState('red');
  
  return (
    <div style={{ backgroundColor: color, padding: '20px' }}>
      <h2>Color Picker</h2>
      {colors.map((col) => (
        <button key={col} onClick={() => setColor(col)}>
          {col}
        </button>
      ))}
      <p>Selected: {color}</p>
    </div>
  );
}

export default ColorPicker;