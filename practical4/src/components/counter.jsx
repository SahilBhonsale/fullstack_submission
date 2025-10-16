import { useState } from 'react';
import '../assets/styles.css';

function Counter() {
  const [count, setCount] = useState(0);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);
  const incrementFive = () => setCount(count + 5);

  return (
    <div className="counter-container">
      <h1 className="title">Counter</h1>
      <div className="counter-display">{count}</div>
      <div className="button-group">
        <button className="btn" onClick={increment}>Increment</button>
        <button className="btn" onClick={decrement}>Decrement</button>
        <button className="btn" onClick={reset}>Reset</button>
        <button className="btn" onClick={incrementFive}>+5</button>
      </div>
      <div className="input-group">
        <input
          type="text"
          className="input-field"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <input
          type="text"
          className="input-field"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
      </div>
      <p className="name-display">
        {firstName || lastName ? `${firstName} ${lastName}`.trim() : 'Enter your name above'}
      </p>
    </div>
  );
}

export default Counter;