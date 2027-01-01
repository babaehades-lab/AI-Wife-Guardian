import React, { useEffect, useRef, useState } from 'react';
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

// نمایش تاریخ شمسی و میلادی
function DualCalendar() {
  const [date, setDate] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDate(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const persianDate = new Intl.DateTimeFormat(
    'fa-IR-u-ca-persian',
    {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }
  ).format(date);

  const gregorianDate = new Intl.DateTimeFormat(
    'en-GB-u-ca-gregory',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }
  ).format(date);

  return (
    <section className="panel calendar-card">
      <h3>امروز در دنیای ما</h3>

      <p>
        ☀️ تاریخ شمسی:
        <strong>{persianDate}</strong>
      </p>

      <p>
        تاریخ میلادی:
        <strong>{gregorianDate}</strong>
      </p>
    </section>
  );
}

// نمایشگر شخصیت سه‌بعدی
function CharacterViewer() {
  const viewerRef = useRef(null);

  const [modelUrl, setModelUrl] = useState('');
  const [modelName, setModelName] = useState('');

  useEffect(() => {
    return () => {
      if (modelUrl) {
        URL.revokeObjectURL(modelUrl);
      }
    };
  }, [modelUrl]);

  function uploadModel(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const fileName = file.name.toLowerCase();

    if (
      !fileName.endsWith('.glb') &&
      !fileName.endsWith('.gltf')
    ) {
      alert('لطفاً فایل GLB یا GLTF انتخاب کنید.');
      event.target.value = '';
      return;
    }

    const newUrl = URL.createObjectURL(file);

    setModelUrl(previous => {
      if (previous) {
        URL.revokeObjectURL(previous);
      }

      return newUrl;
    });

    setModelName(file.name);
    event.target.value = '';
  }

  function setView(view) {
    if (!viewerRef.current) return;

    const angles = {
      front: '0deg 75deg 3m',
      back: '180deg 75deg 3m',
      left: '-90deg 75deg 3m',
      right: '90deg 75deg 3m'
    };

    viewerRef.current.setAttribute(
      'camera-orbit',
      angles[view]
    );
  }

  return (
    <section className="panel">

      <h2>شخصیت سه‌بعدی من</h2>

      <div className="viewer-container">

        {modelUrl ? (
          <model-viewer
            ref={viewerRef}
            src={modelUrl}
            alt="مدل سه‌بعدی شخصیت"
            camera-controls
            touch-action="pan-y"
            auto-rotate
            shadow-intensity="1"
            exposure="1"
            environment-image="neutral"
            camera-orbit="0deg 75deg 3m"
            field-of-view="30deg"
            style={{
              width: '100%',
              height: '480px',
              background: '#21182d',
              borderRadius: '18px'
            }}
          />
        ) : (
          <div className="viewer-placeholder">

            <div className="avatar">👩🏻</div>

            <h3>شخصیت سه‌بعدی</h3>

            <p>
              هنوز مدل سه‌بعدی بارگذاری نشده است.
            </p>

            <p className="note">
              برای شروع، فایل GLB شخصیت را انتخاب کنید.
            </p>

          </div>
        )}

      </div>

      <label className="upload-button">

        بارگذاری مدل سه‌بعدی

        <input
          type="file"
          accept=".glb,.gltf,model/gltf-binary,model/gltf+json"
          onChange={uploadModel}
          hidden
        />

      </label>

      {modelName && (
        <p className="note">
          مدل انتخاب‌شده: {modelName}
        </p>
      )}

      <h3>کنترل زاویه دید</h3>

      <div className="action-grid">

        <button onClick={() => setView('front')}>
          نمای روبه‌رو
        </button>

        <button onClick={() => setView('back')}>
          نمای پشت
        </button>

        <button onClick={() => setView('left')}>
          نمای چپ
        </button>

        <button onClick={() => setView('right')}>
          نمای راست
        </button>

      </div>

      <p className="note">
        برای چرخش ۳۶۰ درجه، مدل را با انگشت لمس و حرکت دهید.
        برای بزرگ‌نمایی از دو انگشت استفاده کنید.
      </p>

    </section>
  );
}

// برنامه اصلی
export default function App() {

  const [active, setActive] = useState('home');

  const [messages, setMessages] = useState([]);

  const [input, setInput] = useState('');

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMessages(ChatService.getHistory());
  }, []);

  // ارسال پیام
  function sendMessage(event) {
    event.preventDefault();

    const content = input.trim();

    if (!content) return;

    const message = ChatService.saveMessage(
      'user',
      content
    );

    setMessages(previous => [...previous, message]);

    setInput('');
  }

  // پاک کردن تاریخچه
  function clearChat() {
    if (!window.confirm('تمام تاریخچه گفتگو پاک شود؟')) {
      return;
    }

    ChatService.clearHistory();

    setMessages([]);
  }

  // جابه‌جایی بین بخش‌ها
  function navigate(id) {
    setActive(id);
    setMenuOpen(false);
  }

  // محتوای صفحات
  function renderContent() {

    switch (active) {

      case 'character':
        return <CharacterViewer />;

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
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="پیام خود را بنویسید..."
              />

              <button
                type="submit"
                disabled={!input.trim()}
              >
                ارسال پیام
              </button>

            </form>

            <button
              className="secondary"
              onClick={clearChat}
            >
              پاک کردن تاریخچه
            </button>

            <p className="note">
              حافظه محلی فعال است.
              موتور پاسخ هوشمند هنوز متصل نشده است.
            </p>

          </section>
        );

      case 'memory':
        return (
          <section className="panel">

            <h2>حافظه هوشمند</h2>

            <p>
              تعداد پیام‌های ذخیره‌شده: {messages.length}
            </p>

            <p>
              ذخیره‌سازی محلی مرورگر فعال است.
            </p>

            <p className="note">
              حافظه بلندمدت در مرحله توسعه قرار دارد.
            </p>

          </section>
        );

      case 'house':
        return (
          <section className="panel">

            <h2>خانه من</h2>

            <div className="feature-icon">🏡</div>

            <p>
              محیط خانه و اتاق‌های شخصیت
            </p>

            <p className="note">
              محیط سه‌بعدی خانه در مراحل بعدی ساخته می‌شود.
            </p>

          </section>
        );

      case 'clothes':
        return (
          <section className="panel">

            <h2>پوشاک و ظاهر</h2>

            <div className="feature-icon">👗</div>

            <p>
              مدیریت لباس‌ها و ظاهر شخصیت
            </p>

            <p className="note">
              سیستم تعویض لباس در مراحل بعدی توسعه می‌یابد.
            </p>

          </section>
        );

      case 'media':
        return (
          <section className="panel">

            <h2>صدا و تصویر</h2>

            <div className="feature-icon">🎙️</div>

            <p>
              ارتباط صوتی و تصویری فارسی
            </p>

            <p className="note">
              اتصال میکروفون و دوربین در مراحل بعدی انجام می‌شود.
            </p>

          </section>
        );

      case 'guardian':
        return (
          <section className="panel">

            <h2>AI Guardian</h2>

            <div className="feature-icon">🛡️</div>

            <p>
              مرکز مدیریت امکانات محافظتی
            </p>

            <p className="note">
              ابزارهای امنیتی در مراحل بعدی توسعه می‌یابند.
            </p>

          </section>
        );

      case 'settings':
        return (
          <section className="panel">

            <h2>تنظیمات</h2>

            <p>
              نام برنامه: AI Wife & Guardian
            </p>

            <p>
              زبان: فارسی
            </p>

            <p>
              نسخه: 2.1
            </p>

          </section>
        );

      default:
        return (
          <>

            <section className="welcome-card">

              <div className="avatar">👩🏻</div>

              <h2>
                به خانه هوشمند خوش آمدید
              </h2>

              <p>
                همراه فارسی‌زبان شما آماده توسعه است.
              </p>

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

              <p>نمایشگر سه‌بعدی: آماده بارگذاری مدل</p>

            </section>

          </>
        );
    }
  }

  return (

    <main className="app" dir="rtl">

      {/* تاریخ همیشه اولین بخش قابل مشاهده است */}
      <DualCalendar />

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
              className={
                active === item.id ? 'selected' : ''
              }
              onClick={() => navigate(item.id)}
            >

              <span>{item.icon}</span>

              {item.title}

            </button>

          ))}

        </nav>

      )}

      <div className="page-title">

        {sections.find(
          item => item.id === active
        )?.title}

      </div>

      {renderContent()}

      <footer>
        AI Wife & Guardian © 2027
      </footer>

    </main>
  );
}
