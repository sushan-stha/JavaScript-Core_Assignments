import { useState } from 'react';

function TrafficLight() {
  const lights = ['red', 'yellow', 'green'];
  const [current, setCurrent] = useState(0);
  
  const changeLight = () => {
    setCurrent((current + 1) % lights.length);
  };
  
  return (
    <div>
      <h2>Traffic Light</h2>
      <div>
        {lights.map((light, index) => (
          <div
            key={light}
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              backgroundColor: index === current ? light : 'gray',
              margin: '10px'
            }}
          />
        ))}
      </div>
      <button onClick={changeLight}>Change Light</button>
      <p>Current: {lights[current]}</p>
    </div>
  );
}

export default TrafficLight;