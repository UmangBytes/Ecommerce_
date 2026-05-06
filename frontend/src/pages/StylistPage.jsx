import { useState, useRef, useEffect } from 'react';
import './StylistPage.css';

const initialMessages = [
  {
    from: 'ai',
    text: "Hi! I'm your AURA AI Stylist. I've analyzed your style profile and I'm ready to help you build your perfect wardrobe. What are you looking for today?",
    time: '10:41 AM',
  },
  {
    from: 'user',
    text: 'I need an outfit for a business dinner next week.',
    time: '10:42 AM',
  },
  {
    from: 'ai',
    text: "Perfect choice for a business dinner. Based on your preference for neutral tones and structured silhouettes, I'd recommend our Structured Wool Blazer in Dove Gray paired with the Draped Wide-Leg Trousers. This combination scores 97% on your personal style matrix.",
    time: '10:42 AM',
  },
];

const suggestions = [
  'I prefer minimal jewelry',
  'Show me shoe options',
  'What about a bag?',
  'Keep it monochromatic',
];

const selection = [
  { name: 'Structured Wool Blazer', detail: 'Dove Gray · $520', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&q=80' },
  { name: 'Draped Wide-Leg Trouser', detail: 'Charcoal · $280', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80' },
  { name: 'Molten Hoops', detail: 'Gold · $120', img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&q=80' },
];

const StylistPage = ({ navigate }) => {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text) => {
    if (!text.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(m => [...m, { from: 'user', text, time: now }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [
        ...m,
        {
          from: 'ai',
          text: "Great taste! I've updated your current look selection. The combination creates a perfectly balanced ensemble — sophisticated yet approachable. Total look value: $920.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1600);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); }
  };

  return (
    <div className="stylist page-enter">
      <div className="container stylist__layout">
        {/* Left: selection panel */}
        <div className="stylist__panel">
          <div className="stylist__panel-header">
            <h2 className="stylist__panel-title">Current Selection</h2>
            <div className="ai-chip"><span className="sparkle">✦</span> AI Curated</div>
          </div>

          <div className="selection-list">
            {selection.map((item, i) => (
              <div key={i} className="selection-item card">
                <div className="selection-item__img">
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="selection-item__info">
                  <span className="selection-item__name">{item.name}</span>
                  <span className="selection-item__detail">{item.detail}</span>
                </div>
                <button className="btn-icon selection-item__remove" aria-label="Remove">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>

          <div className="stylist__total glass">
            <div className="stylist__total-row">
              <span>Total Look</span>
              <span className="stylist__total-price">$920</span>
            </div>
            <div className="stylist__match-score">
              <span className="stylist__score-label">Style Match</span>
              <div className="stylist__score-bar">
                <div className="stylist__score-fill" style={{ width: '97%' }} />
              </div>
              <span className="stylist__score-pct">97%</span>
            </div>
          </div>

          <button className="btn btn-primary stylist__checkout-btn" onClick={() => navigate('checkout')}>
            Add Entire Look to Bag
          </button>
        </div>

        {/* Right: Chat */}
        <div className="stylist__chat glass">
          {/* Chat header */}
          <div className="chat__header">
            <div className="chat__avatar">
              <span>✦</span>
            </div>
            <div>
              <div className="chat__name">AURA Stylist</div>
              <div className="chat__status">
                <span className="chat__status-dot" />
                Online
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="chat__messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat__msg chat__msg--${msg.from}`}>
                {msg.from === 'ai' && (
                  <div className="chat__msg-avatar"><span>✦</span></div>
                )}
                <div className="chat__msg-bubble">
                  <p>{msg.text}</p>
                  <span className="chat__msg-time">{msg.time}</span>
                </div>
              </div>
            ))}
            {typing && (
              <div className="chat__msg chat__msg--ai">
                <div className="chat__msg-avatar"><span>✦</span></div>
                <div className="chat__msg-bubble chat__typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Suggestions */}
          <div className="chat__suggestions">
            {suggestions.map((s, i) => (
              <button key={i} className="tag" onClick={() => send(s)}>{s}</button>
            ))}
          </div>

          {/* Input */}
          <div className="chat__input-row">
            <textarea
              className="chat__textarea"
              placeholder="Ask your stylist anything..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              rows={1}
            />
            <button
              className="btn btn-primary chat__send"
              onClick={() => send(input)}
              disabled={!input.trim()}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StylistPage;
