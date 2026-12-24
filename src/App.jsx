import React from 'react';

export default function App() {
return (
<main dir="rtl" className="app">
<header>
<h1>AI Wife & Guardian</h1>
<p>همراه هوشمند فارسی‌زبان</p>
</header>

  <section className="character">
    <div className="avatar">🤖</div>
    <h2>همراه هوشمند شما</h2>
    <p>شخصیت هوش مصنوعی آماده توسعه است.</p>
  </section>

  <section className="chat">
    <h3>گفت‌وگو</h3>
    <div className="message">
      سلام! به پروژه همراه هوشمند خوش آمدید.
    </div>
    <input
      type="text"
      placeholder="پیام خود را بنویسید..."
      disabled
    />
    <button disabled>ارسال</button>
  </section>

  <footer>
    AI Wife & Guardian | Version 1.0
  </footer>
</main>

);
}