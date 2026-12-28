import React, { useEffect, useState } from 'react';
import { ChatService } from './services/chat.js';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    setMessages(ChatService.getHistory());
  }, []);

  function sendMessage(event) {
    event.preventDefault();

    const content = input.trim();
    if (!content) return;

    const message = ChatService.saveMessage('user', content);

    setMessages(previous => [...previous, message]);
    setInput('');
  }

  function clearChat() {
    if (!window.confirm('تمام تاریخچه گفتگو پاک شود؟')) return;

    ChatService.clearHistory();
    setMessages([]);
  }

  return (
    <main dir="rtl" className="app">

      <header>
        <h1>AI Wife & Guardian</h1>
        <p>همراه هوشمند فارسی‌زبان</p>
      </header>

      <section className="character">
        <div className="avatar">🤖</div>
        <h2>همراه هوشمند شما</h2>
        <p>آماده گفت‌وگو</p>
      </section>

      <section className="chat">

        <h3>گفت‌وگو</h3>

        <div className="messages">
          {messages.length === 0 && (
            <div className="message assistant">
              سلام! به پروژه همراه هوشمند خوش آمدید.
            </div>
          )}

          {messages.map(message => (
            <div
              key={message.id}
              className={`message ${message.role}`}
            >
              {message.content}
            </div>
          ))}
        </div>

        <form onSubmit={sendMessage}>
          <input
            type="text"
            value={input}
            onChange={event => setInput(event.target.value)}
            placeholder="پیام خود را بنویسید..."
          />

          <button type="submit" disabled={!input.trim()}>
            ارسال پیام
          </button>
        </form>

        <button
          type="button"
          className="clear-button"
          onClick={clearChat}
        >
          پاک کردن تاریخچه
        </button>

        <p className="status">
          حافظه محلی مکالمات فعال است.
          موتور پاسخ هوشمند هنوز متصل نشده است.
        </p>

      </section>

      <footer>
        AI Wife & Guardian | Version 1.0
      </footer>

    </main>
  );
}