import { useState } from 'react';

function PasswordToggle() {
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState('mypassword123');
  
  return (
    <div>
      <h2>Password Toggle</h2>
      <input 
        type={show ? 'text' : 'password'} 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={() => setShow(!show)}>
        {show ? 'Hide' : 'Show'} Password
      </button>
    </div>
  );
}

export default PasswordToggle;