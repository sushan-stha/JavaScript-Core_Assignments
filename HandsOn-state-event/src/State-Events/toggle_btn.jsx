import { useState } from 'react';

function ToggleButton() {
  const [isOn, setIsOn] = useState(false);
  
  return (
    <div>
      <h2>Toggle Me: {isOn ? 'ON' : 'OFF'}</h2>
      <button onClick={() => setIsOn(!isOn)}>
        {isOn ? 'Turn OFF' : 'Turn ON'}
      </button>
    </div>
  );
}

export default ToggleButton;