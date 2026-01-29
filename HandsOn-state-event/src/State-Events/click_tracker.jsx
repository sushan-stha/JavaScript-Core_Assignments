import { useState } from 'react';

function ClickTracker() {
  const [clicks, setClicks] = useState(0);
  
  return (
    <div>
      <h2>Click Tracker: {clicks}</h2>
      <div onClick={() => setClicks(clicks + 1)}>
        <button>Click Me!</button>
      </div>
      <button onClick={() => setClicks(0)}>Reset</button>
    </div>
  );
}

export default ClickTracker;