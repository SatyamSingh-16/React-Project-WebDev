import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [quote, setQuote] = useState("");
  const [likedQuotes, setLikedQuotes] = useState(() => {
    const saved = localStorage.getItem("likedQuotes");
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(true);

  const fetchQuote = async () => {
    setLoading(true);
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json();
    setQuote(data.slip.advice);
    setLoading(false);
  };

  useEffect(() => {
    const loadQuote = async () => {
      try {
        setLoading(true);

        const res = await fetch("https://api.adviceslip.com/advice");
        const data = await res.json();

        setQuote(data.slip.advice);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadQuote();
  }, []);

  useEffect(() => {
    localStorage.setItem("likedQuotes", JSON.stringify(likedQuotes));
  }, [likedQuotes]);

  const likeQuote = () => {
    if (!likedQuotes.includes(quote)) {
      setLikedQuotes([...likedQuotes, quote]);
    }
  };

  return (
    <div className="page">
      <div className="main-card">
        <h1 className="title">Daily Motivation 🌞</h1>

        {loading ? (
          <div className="quote-card loading">Loading inspiration...</div>
        ) : (
          <div className="quote-card">"{quote}"</div>
        )}

        <div className="buttons">
          <button onClick={fetchQuote} disabled={loading} className="btn new">
            {loading ? "Loading..." : "New Quote"}
          </button>

          <button onClick={likeQuote} className="btn like">
            ❤️ Like
          </button>
        </div>

        <p className="count">Liked Quotes: {likedQuotes.length}</p>
      </div>
    </div>
  );
}
