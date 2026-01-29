import { useState } from 'react';

function QuoteGenerator() {
  const quotes = [
    "The only way to do great work is to love what you do.",
    "Life is what happens when you're busy making other plans.",
    "The future belongs to those who believe in their dreams.",
    "Talent without working hard is nothing.",
    "Do what you can with all you have, wherever you are.",
    "Success is not in what you have, but who you are.",
    "The best way to predict the future is to create it."

  ];
  
  const [quote, setQuote] = useState(quotes[0]);
  
  const getQuote = () => {
    const random = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[random]);
  };
  
  return (
    <div>
      <h2>Random Quote</h2>
      <p>"{quote}"</p>
      <button onClick={getQuote}>New Quote</button>
    </div>
  );
}

export default QuoteGenerator;