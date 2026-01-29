import { useState } from 'react';

function ImageToggle() {
  const [show, setShow] = useState(true);
  
  return (
    <div>
      <h2>Show/Hide Image</h2>
      <button onClick={() => setShow(!show)}>
        {show ? 'Hide' : 'Show'} Image
      </button>
      {show && <img src="https://plus.unsplash.com/premium_photo-1761696091312-5f580b6a5af1?q=80&w=1135&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Random" />}
    </div>
  );
}

export default ImageToggle;