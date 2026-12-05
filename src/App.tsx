import { useState } from "react";

const features = [
  {
    title: "Ясный план",
    text: "Соберите задачи в понятный список. Главное больше не потеряется.",
    preview: (
      <div className="plan-preview">
        <span>✓&nbsp; Главное на сегодня</span>
        <span>○&nbsp; Остальное — потом</span>
      </div>
    ),
  },
  {
    title: "Время для фокуса",
    text: "Выберите важное и занимайтесь одним делом. Без лишнего шума.",
    preview: (
      <div className="timer-preview">
        <span>25:00</span>
        <b>ФОКУС<br />НА ГЛАВНОМ</b>
      </div>
    ),
  },
  {
    title: "Идеи рядом",
    text: "Сохраняйте мысли, пока они свежие. Вернётесь к ним в нужный момент.",
    preview: (
      <div className="idea-preview">
        <b>А что, если…</b>
        <span>Место для хорошей мысли</span>
      </div>
    ),
  },
  {
    title: "Видимый прогресс",
    text: "Замечайте каждый маленький шаг. Из них складываются большие дела.",
    preview: (
      <div className="chart-preview">
        <div><span>Эта неделя</span><small>+ маленькая победа</small></div>
        <div className="bars">
          {[18, 28, 22, 38, 32, 46, 40].map((height, index) => (
            <i className={index === 5 ? "active" : ""} key={height} style={{ height }} />
          ))}
        </div>
      </div>
    ),
  },
];

const steps = [
  ["Освободите голову", "Запишите всё, что хочется сделать. Задачи, идеи и большие «когда-нибудь»."],
  ["Расставьте приоритеты", "Выберите то, что важно сегодня. Остальное спокойно подождёт."],
  ["Двигайтесь в своём ритме", "Делайте по одному шагу. Отмечайте сделанное и оставляйте время для себя."],
];

const reviews = [
  ["«Раньше мой день начинался с тревоги. Теперь — с трёх понятных задач. И этого достаточно».", "Анна", "Дизайнер · фриланс"],
  ["«Наконец-то планировщик, который не требует планировать сам планировщик. Открыл — и всё понятно».", "Михаил", "Продакт-менеджер"],
  ["«Складываю сюда рабочие задачи и личные идеи. В голове стало тише, а на прогулки — больше времени».", "Екатерина", "Редактор"],
];

function Star({ size = 20 }: { size?: 20 | 24 | 32 }) {
  return <img className="star" src={`/assets/star-${size}.svg`} width={size} height={size} alt="" />;
}

function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`logo ${footer ? "logo-footer" : ""}`} href="#top" aria-label="Takt — на главную">
      <Star size={footer ? 20 : 32} />
      <span>takt.</span>
    </a>
  );
}

function PlannerPreview() {
  return (
    <div className="planner-panel" aria-label="Предпросмотр планировщика Takt">
      <div className="dashboard">
        <aside className="dashboard-sidebar">
          <Star />
          <b className="dashboard-logo">takt.</b>
          <nav><b>Мой день</b><span>Все задачи</span><span>Мои идеи</span></nav>
          <div><small>НЕ СПЕШИТЕ</small><strong>Всё важное<br />успеется.</strong></div>
        </aside>
        <div className="today">
          <div className="date-row"><span>Понедельник, 18 мая</span><span>☼</span></div>
          <div className="greeting"><b>Хороший день, Саша</b><span>Сегодня есть место для главного.</span></div>
          <div className="task-heading"><b>Мой день</b><span>3 задачи</span></div>
          <div className="tasks">
            <div className="task done"><i>✓</i><span>Наметить план на неделю</span></div>
            <div className="task"><i /><span>Подготовить концепцию</span></div>
            <div className="task"><i /><span>Прогуляться без телефона</span></div>
          </div>
          <div className="progress">
            <div><span>Маленький шаг — уже движение</span><b>1 из 3</b></div>
            <div className="progress-track"><i /></div>
          </div>
        </div>
      </div>
      <div className="focus-note"><Star /><b>В своём темпе. Всё получится.</b></div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode }) {
  return (
    <header className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <div className="heading-row">
        <h2>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
    </header>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="page" id="top">
      <header className="site-header">
        <Logo />
        <nav className={`main-nav ${menuOpen ? "open" : ""}`} aria-label="Основная навигация">
          <a href="#features" onClick={() => setMenuOpen(false)}>Возможности</a>
          <a href="#steps" onClick={() => setMenuOpen(false)}>Как это работает</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>Отзывы</a>
        </nav>
        <a className="try-button" href="#start">Попробовать</a>
        <button className="menu-button" type="button" aria-label="Открыть меню" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-message">
            <p className="eyebrow">ВАШ СПОКОЙНЫЙ РАБОЧИЙ РИТМ</p>
            <h1>Большие планы.<br />Маленькие шаги.</h1>
            <p className="hero-copy">Соберите задачи, идеи и цели в одном месте — и освободите пространство для самого важного.</p>
            <div className="get-started">
              <a className="primary-button" href="#start">Начать планировать <span>→</span></a>
              <small>Бесплатно. Без привязки карты.</small>
            </div>
          </div>
          <PlannerPreview />
        </section>

        <section className="section features" id="features">
          <SectionHeading eyebrow="МЕНЬШЕ ШУМА. БОЛЬШЕ ЯСНОСТИ." title={<>Всё на своих местах.<br />И в голове тоже.</>} intro={<>Не нужно держать всё в голове.<br />Для этого есть Takt.</>} />
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-visual">{feature.preview}</div>
                <div><h3>{feature.title}</h3><p>{feature.text}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section steps" id="steps">
          <SectionHeading eyebrow="ПРОСТО НАЧАТЬ. ПРИЯТНО ПРОДОЛЖАТЬ." title={<>От идеи до дела —<br />в три простых шага</>} intro={<>Никаких сложных настроек.<br />Только вы и ваши планы.</>} />
          <div className="step-grid">
            {steps.map(([title, text], index) => (
              <article className="step" key={title}>
                <span className={`step-number ${index === 0 ? "active" : ""}`}>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section reviews" id="reviews">
          <SectionHeading eyebrow="ПЛАНЫ МЕНЯЮТСЯ. СПОКОЙСТВИЕ ОСТАЁТСЯ." title="Меньше суеты. Больше жизни." />
          <div className="review-grid">
            {reviews.map(([quote, name, role], index) => (
              <article className={`review ${index === 1 ? "highlight" : ""}`} key={name}>
                <blockquote>{quote}</blockquote>
                <div><b>{name}</b><span>{role}</span></div>
              </article>
            ))}
          </div>
          <small className="review-note">Примеры отзывов — для иллюстрации</small>
        </section>

        <section className="cta-wrap" id="start">
          <div className="cta">
            <div><h2>Место для планов.<br />Время для жизни.</h2><p>Начните с одного маленького шага. Остальное сложится.</p></div>
            <div className="cta-action"><a href="#top">Начать планировать <span>→</span></a><small>Бесплатно. В вашем темпе.</small></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand"><Logo footer /><span>Планы в порядке. Вы — в моменте.</span></div>
          <nav><a href="#features">Возможности</a><a href="mailto:hello@takt.app?subject=Поддержка">Поддержка</a><a href="mailto:hello@takt.app">hello@takt.app</a></nav>
        </div>
        <div className="footer-rule" />
        <div className="legal"><span>© 2026 Takt. В своём ритме.</span><a href="#top">Политика конфиденциальности</a></div>
      </footer>
    </div>
  );
}
