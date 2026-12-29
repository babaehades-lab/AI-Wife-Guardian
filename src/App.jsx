import React, { useEffect, useState } from 'react';
import { ChatService } from './services/chat.js';

const sections = [
{ id: 'home', icon: '⌂', title: 'داشبورد' },
{ id: 'character', icon: '♙', title: 'شخصیت سه‌بعدی' },
{ id: 'chat', icon: '✉', title: 'گفت‌وگو' },
{ id: 'memory', icon: '◈', title: 'حافظه هوشمند' },
{ id: 'house', icon: '⌂', title: 'خانه من' },
{ id: 'clothes', icon: '♧', title: 'پوشاک و ظاهر' },
{ id: 'media', icon: '◉', title: 'صدا و تصویر' },
{ id: 'guardian', icon: '⬡', title: 'Guardian' },
{ id: 'settings', icon: '⚙', title: 'تنظیمات' }
];

export default function App() {
const [active, setActive] = useState('home');
const [messages, setMessages] = useState([]);
const [input, setInput] = useState('');
const [menuOpen, setMenuOpen] = useState(false);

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

function navigate(id) {
setActive(id);
setMenuOpen(false);
}

function renderContent() {
switch (active) {
case 'character':
return (
<section className="panel">
<h2>شخصیت سه‌بعدی</h2>
<div className="avatar">👩🏻</div>
<p>محیط مدیریت شخصیت هوشمند</p>
<div className="action-grid">
<button>بارگذاری تصویر مرجع</button>
<button>بارگذاری مدل سه‌بعدی</button>
<button>نمای روبه‌رو</button>
<button>نمای پشت</button>
<button>چرخش ۳۶۰ درجه</button>
</div>
<p className="note">برای نمایش مدل واقعی، موتور سه‌بعدی باید متصل شود.</p>
</section>
);

  case 'chat':
    return (
      <section className="panel">
        <h2>گفت‌وگوی هوشمند</h2>
        <div className="messages">
          {messages.length === 0 && (
            <div className="message assistant">
              سلام! به همراه هوشمند فارسی‌زبان خوش آمدید.
            </div>
          )}
          {messages.map(message => (
            <div key={message.id} className={`message ${message.role}`}>
              {message.content}
            </div>
          ))}
        </div>
        <form onSubmit={sendMessage}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="پیام خود را بنویسید..."
          />
          <button type="submit" disabled={!input.trim()}>
            ارسال پیام
          </button>
        </form>
        <button className="secondary" onClick={clearChat}>
          پاک کردن تاریخچه
        </button>
        <p className="note">ذخیره مکالمات فعال است. موتور پاسخ هوشمند هنوز متصل نشده است.</p>
      </section>
    );

  case 'memory':
    return (
      <section className="panel">
        <h2>حافظه هوشمند</h2>
        <p>تعداد پیام‌های ذخیره‌شده: {messages.length}</p>
        <p>ذخیره‌سازی محلی مرورگر فعال است.</p>
        <p className="note">حافظه بلندمدت اختصاصی در مرحله توسعه قرار دارد.</p>
      </section>
    );

  case 'house':
    return (
      <section className="panel">
        <h2>خانه من</h2>
        <div className="feature-icon">🏡</div>
        <p>محیط خانه و اتاق‌های شخصیت</p>
        <p className="note">سیستم محیط سه‌بعدی خانه در مراحل بعدی ساخته می‌شود.</p>
      </section>
    );

  case 'clothes':
    return (
      <section className="panel">
        <h2>پوشاک و ظاهر</h2>
        <div className="feature-icon">👗</div>
        <p>مدیریت لباس‌ها و ظاهر شخصیت</p>
        <p className="note">سیستم تعویض لباس پس از اتصال مدل سه‌بعدی توسعه می‌یابد.</p>
      </section>
    );

  case 'media':
    return (
      <section className="panel">
        <h2>صدا و تصویر</h2>
        <div className="feature-icon">🎙️</div>
        <p>ارتباط صوتی و تصویری فارسی</p>
        <p className="note">اتصال میکروفون، دوربین و موتور گفتار در مراحل بعدی انجام می‌شود.</p>
      </section>
    );

  case 'guardian':
    return (
      <section className="panel">
        <h2>AI Guardian</h2>
        <div className="feature-icon">🛡️</div>
        <p>مرکز مدیریت امکانات محافظتی</p>
        <p className="note">ابزارهای امنیتی پس از طراحی معماری محافظتی اضافه خواهند شد.</p>
      </section>
    );

  case 'settings':
    return (
      <section className="panel">
        <h2>تنظیمات</h2>
        <p>نام برنامه: AI Wife & Guardian</p>
        <p>زبان: فارسی</p>
        <p>نسخه: 2.0</p>
      </section>
    );

  default:
    return (
      <>
        <section className="welcome-card">
          <div className="avatar">👩🏻</div>
          <h2>به خانه هوشمند خوش آمدید</h2>
          <p>همراه فارسی‌زبان شما آماده توسعه است.</p>
        </section>

        <div className="dashboard-grid">
          {sections.slice(1).map(item => (
            <button
              key={item.id}
              className="dashboard-item"
              onClick={() => navigate(item.id)}
            >
              <span>{item.icon}</span>
              {item.title}
            </button>
          ))}
        </div>

        <section className="panel">
          <h3>وضعیت سیستم</h3>
          <p>حافظه محلی: فعال</p>
          <p>ذخیره مکالمات: فعال</p>
          <p>موتور هوش مصنوعی: در انتظار اتصال</p>
          <p>مدل سه‌بعدی: در انتظار بارگذاری</p>
        </section>
      </>
    );
}

}

return (
<main className="app" dir="rtl">

  <header className="topbar">
    <button
      className="menu-button"
      onClick={() => setMenuOpen(!menuOpen)}
    >
      ☰
    </button>

    <div>
      <h1>AI Wife & Guardian</h1>
      <p>دنیای هوشمند شما</p>
    </div>

    <span className="gold-star">✦</span>
  </header>

  {menuOpen && (
    <nav className="side-menu">
      {sections.map(item => (
        <button
          key={item.id}
          className={active === item.id ? 'selected' : ''}
          onClick={() => navigate(item.id)}
        >
          <span>{item.icon}</span>
          {item.title}
        </button>
      ))}
    </nav>
  )}

  <div className="page-title">
    {sections.find(item => item.id === active)?.title}
  </div>

  {renderContent()}

  <footer>
    AI Wife & Guardian © 2026
  </footer>

</main>

);
}