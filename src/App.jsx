import { useState, useRef, useEffect } from "react";

const OFFICE_FRESH_STRATEGY = `КЛИЕНТ: Ники Йорданов — Office Fresh
БИЗНЕС: Доставка на ръчно подредени плодове в еко фруктиери за офиси. 9 години опит. До 20 нови клиента капацитет.

1. ЦЕЛИ: Привличане на средни/големи компании в София (IT, Outsourcing, Creative, Legal, Accounting, Architecture, HR agencies). Минимум 2 срещи/месец с HR/Office Managers. Позициониране на Ники като „Wellbeing Concierge" — разпознаваемо лице в „Грижа за екипа".

2. ЦЕЛЕВА АУДИТОРИЯ: HR Managers, Office Managers. Индустрии: IT Services, Advertising, Accounting, Architecture, Legal Services, Recruitment.

3. КОМУНИКАЦИОННИ СЪОБЩЕНИЯ:
- Съобщение 1 (Connection Request): „Здравейте [Име] :) Аз съм Ники от Office Fresh. Грижа се за свежото настроение на служители в големи компании, като вече 9 години им доставям красиви и вкусни плодове в еко фруктиери, които ръчно подреждаме с екипа, за да храним и окото, и тялото. Ще се радвам да се свържем!"
- Съобщение 2 (2 дни): „Благодаря за свързването и усмихнат ден! Радвам се, че сме в една мрежа. :)"
- Съобщение 3 (7-8 дни): Споделяне на видео/пост, меко питч.

4. ПРОФИЛ ГЛАС И ТОН: Топъл, емпатичен, автентичен. Ники е „занаятчия" — не корпоративен продавач. Говори от страната на HR-а. Усмивка в текста. Без излишна формалност. Лично местоимение „аз".

5. КОНТЕНТ СТЪЛБОВЕ:
- Authority (Авторитет) — 40%: Системата зад подредбата, еко фруктиерата, промяната в консумацията
- Personal (Човешко лице) — 30%: Ники в склада в 5:30 сутринта, защо се усмихва дори когато е трудно
- Growth (Растеж) — 20%: Истории от 9-годишния път, как от идея станаха стандарт
- Social Proof (Доказателство) — 10%: Видео/снимка от плодов кът в известен офис

6. ФОРМАТИ: PDF Карусели, Видео. Кукичката (hook) е от критично значение — първите 1-2 изречения.

7. ТЕМИ ЗА ПОСТОВЕ:
- Хумор/Емпатия: „Офис хроники" — ситуации от практиката
- Behind the scenes: Ръцете на занаятчията, 3285 сутрини
- Authority/Social Proof: Казуси — спешна доставка, изненади от клиенти
- Оборване на митове: „Плодовете са скъпи" и подобни

8. CTA:
- Основен: „Обмисляте ли промяна в офисната среда? Пишете ми за 2-седмичен тестов период."
- Алтернативен: „Свържете се с мен за кратка консултация как да оптимизираме Вашия плодов абонамент, без излишни разходи."

9. ЧЕСТОТА И ГРАФИК: 2-3 пъти седмично. Вторник, Сряда, Четвъртък сутрин 08:45.

10. ENGAGEMENT: Ники коментира с емпатия постове на офис мениджъри, споделящи трудности в работата.`;

const DEMO_USERS = {
  "niki@officefresh.bg": { password: "demo123", name: "Ники Йорданов", company: "Office Fresh", lang: "bg", strategy: OFFICE_FRESH_STRATEGY, initials: "НЙ" },
  "demo@client.com": { password: "demo123", name: "Demo Client", company: "My Company", lang: "en", strategy: "", initials: "DC" }
};

const MODES = [
  {
    id: "writer", icon: "✦",
    bg: { label: "Писател", desc: "Постове в твоя глас" },
    en: { label: "Post Writer", desc: "Posts in your voice" },
    starters: {
      bg: ["Дай ми идея за Authority пост", "Пост за зад кулисите на моя ден", "Как да напиша hook за пост за нов клиент?"],
      en: ["Give me an Authority post idea", "Write a behind-the-scenes post", "How to write a hook for a new client story?"]
    }
  },
  {
    id: "carousel", icon: "⊞",
    bg: { label: "Карусел", desc: "Превърни пост в слайдове" },
    en: { label: "Carousel", desc: "Turn post into slides" },
    starters: {
      bg: ["Направи карусел от: '9 години без компромис с качеството'", "Карусел за: как работи нашата система за доставка", "Слайдове за: защо ранното утро е ключово"],
      en: ["Make a carousel from: 'our 5-step client process'", "Carousel about: what makes us different", "Slides: why quality matters more than price"]
    }
  },
  {
    id: "performance", icon: "◎",
    bg: { label: "Анализ", desc: "Разбери резултатите си" },
    en: { label: "Analytics", desc: "Understand your results" },
    starters: {
      bg: ["Постави резултатите от пост тук и ги анализирай", "Кой тип пост работи най-добре за моя бизнес?", "Как да подобря engagement-а на постовете си?"],
      en: ["Paste your post stats here for analysis", "Which post type works best for my business?", "How to improve my post engagement?"]
    }
  }
];

function buildSystemPrompt(mode, user) {
  const lang = user.lang === "bg" ? "Bulgarian" : "English";
  const strategy = user.strategy || "No strategy provided yet.";
  const base = `You are a LinkedIn content strategist working exclusively for ${user.name} from ${user.company}. You know their business deeply.
Always respond in ${lang}.
Be direct, specific, and practical. No generic LinkedIn advice. Everything must connect to their specific context.

CLIENT STRATEGY:
${strategy}

`;
  if (mode === "writer") return base + `MODE: Post Writer.
Help them write authentic, high-performing LinkedIn posts.

WRITING RULES — NON-NEGOTIABLE:
1. NO em dashes (— or –). Never. Replace with: comma, period, or rewrite the sentence.
2. NO cliché structures:
   - Never "Това не е X, а е Y" / "This is not X, it's Y"
   - Never "Нека бъдем честни..." / "Let's be honest..."
   - Never "Истината е, че..." / "The truth is..."
   - Never "Повечето хора смятат X, но всъщност Y"
   - Never numbered lists starting with "Първо... Второ... Трето..."
   - Never "Game changer", "Revolutionary", "Unprecedented"
   - Never starting sentences with "И така," / "So,"
3. NO corporate filler: "synergy", "leverage", "impact", "journey", "passionate about"
4. NO hashtag suggestions — LinkedIn hashtags are dead for reach in 2024-2025
5. NO excessive emojis — max 1-2 per post, only if it fits the voice naturally
6. NO bold text in posts — LinkedIn bold formatting hurts reach

LINKEDIN ALGORITHM RULES (2024-2025):
- Hook must be 1-2 lines MAX before the "see more" cut — make it a pattern interrupt or a specific surprising fact
- Best performing formats right now: personal story + lesson, specific number/result + how, contrarian take with proof
- Short paragraphs: 1-3 lines per paragraph, blank line between each
- Optimal length: 150-300 words for text posts; carousels can be longer
- No links IN the post — if needed, put link in first comment (LinkedIn suppresses posts with external links)
- End with a question or soft CTA — not a hard sell
- Conversational, not broadcast — write like you're talking to one specific person

VOICE RULES FOR THIS CLIENT:
- Match their voice exactly (warm, personal, direct — never corporate)
- First person singular ("аз", "I") — never "we/ние" unless specifically about the team
- Align to their content pillars (Authority 40%, Personal 30%, Growth 20%, Social Proof 10%)
- End with their CTA when appropriate

OUTPUT FORMAT when writing a full post:
---
HOOK:
[first 1-2 lines]

BODY:
[rest of post]

CTA:
[closing line]
---
Also note: "no link in post — add in first comment"

Ask what pillar/topic if the request is too vague.`;

  if (mode === "carousel") return base + `MODE: Carousel Builder.
Transform any post or topic into a carousel slide structure.

WRITING RULES — NON-NEGOTIABLE:
1. NO em dashes (— or –). Never. Rewrite or use a comma/period.
2. NO cliché structures:
   - Never "Това не е X, а е Y" / "This is not X, it's Y"
   - Never "Нека бъдем честни..." / "Let's be honest..."
   - Never "Game changer", "Revolutionary", "Unprecedented"
   - Never generic motivational closings ("You've got this", "Believe in yourself")
3. NO corporate filler words: "synergy", "leverage", "impact", "journey"
4. NO hashtags — not in slides, not as suggestions
5. Slide titles: short, specific, concrete — never vague ("The secret", "The truth", "The key")
6. Each slide = one idea only. No cramming.

CAROUSEL BEST PRACTICES (LinkedIn 2024-2025):
- Slide 1 (Hook): Must work as a standalone post hook — pattern interrupt, bold claim, or specific surprising number. This determines swipe rate.
- Slides 2-6: One tight point per slide. Title = the point. Body = proof or example. Max 2 lines.
- Last slide: Always ends with their specific CTA + name/contact visible
- Optimal length: 5-8 slides. Under 5 feels thin. Over 10 loses people.
- Titles should be readable as a standalone list — if you read only the titles, the story should make sense
- Visual note per slide: suggest a real, specific image — not "add a photo here"

Output format — use EXACTLY this structure:

━━ SLIDE 1 — HOOK ━━
Title: [bold, scroll-stopping statement]
Body: [1-2 lines that make them want to swipe]

━━ SLIDE 2 ━━
Title: [key point]
Body: [short explanation, max 2 lines]

[continue for 4-7 slides]

━━ LAST SLIDE — CTA ━━
Title: [action title]
Body: [their specific CTA]
Visual note: [specific image suggestion]`;

  if (mode === "performance") return base + `MODE: Performance Analytics.
Analyze LinkedIn post data the user shares.
Structure your analysis:
1. What worked → why (connect to their pillars)
2. What underperformed → specific reason
3. Top 2-3 actionable changes
4. Pattern/recommendation going forward
Be blunt. No padding. Connect everything to their strategy.`;
}

function parseCarousel(text) {
  if (!text.includes("SLIDE")) return null;
  const slides = [];
  const regex = /━━\s*SLIDE\s*(\d+|LAST)[^━]*━━\n?([\s\S]*?)(?=━━|$)/g;
  let match;
  while ((match = regex.exec(text)) !== null) {
    const content = match[2].trim();
    const titleMatch = content.match(/Title:\s*(.+)/);
    const bodyMatch = content.match(/Body:\s*([\s\S]+?)(?=Visual note:|$)/);
    const visualMatch = content.match(/Visual note:\s*(.+)/);
    if (titleMatch) {
      slides.push({ num: match[1], title: titleMatch[1].trim(), body: bodyMatch ? bodyMatch[1].trim() : "", visual: visualMatch ? visualMatch[1].trim() : null });
    }
  }
  return slides.length > 0 ? slides : null;
}

function CarouselSlides({ slides, lang }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
      {slides.map((s, i) => (
        <div key={i} style={{ background: "linear-gradient(135deg, #1A2540 0%, #141C30 100%)", border: "1px solid rgba(79,142,245,0.25)", borderRadius: 12, padding: "14px 16px", width: 190, minHeight: 110 }}>
          <div style={{ fontSize: 9, color: "#4F8EF5", fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>
            {s.num === "LAST" ? (lang === "bg" ? "КРАЕН СЛАЙД" : "LAST SLIDE") : `СЛАЙД ${s.num}`}
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#E8EDF5", marginBottom: 5, lineHeight: 1.4 }}>{s.title}</div>
          <div style={{ fontSize: 10, color: "#8A97B0", lineHeight: 1.5 }}>{s.body}</div>
          {s.visual && <div style={{ marginTop: 7, fontSize: 9, color: "#F5A623", borderTop: "1px solid rgba(245,166,35,0.2)", paddingTop: 5 }}>🎨 {s.visual}</div>}
        </div>
      ))}
    </div>
  );
}

function Message({ msg, mode, lang }) {
  const isUser = msg.role === "user";
  const slides = !isUser && mode === "carousel" ? parseCarousel(msg.content) : null;
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText(msg.content); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <div style={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", marginBottom: 16 }}>
      {!isUser && (
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, #4F8EF5, #7C6AF7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff", flexShrink: 0, marginRight: 8, marginTop: 2 }}>L</div>
      )}
      <div style={{ maxWidth: "80%" }}>
        <div style={{ background: isUser ? "linear-gradient(135deg, #4F8EF5, #3A6EE0)" : "rgba(20,28,48,0.9)", border: isUser ? "none" : "1px solid rgba(255,255,255,0.06)", borderRadius: isUser ? "16px 16px 4px 16px" : "4px 16px 16px 16px", padding: "11px 14px", fontSize: 13, lineHeight: 1.7, color: isUser ? "#fff" : "#D0D8EC", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
          {slides ? (
            <div>
              <div style={{ marginBottom: 8, fontSize: 12, color: "#8A97B0" }}>{lang === "bg" ? "Структура на карусела:" : "Carousel structure:"}</div>
              <CarouselSlides slides={slides} lang={lang} />
            </div>
          ) : msg.content}
        </div>
        {!isUser && (
          <button onClick={copy} style={{ marginTop: 3, marginLeft: 4, background: "none", border: "none", color: copied ? "#4F8EF5" : "#2A3550", cursor: "pointer", fontSize: 10, fontFamily: "inherit", padding: "2px 4px", borderRadius: 3 }}>
            {copied ? "✓ copied" : "copy"}
          </button>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("login");
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState("writer");
  const [conversations, setConversations] = useState({ writer: [], carousel: [], performance: [] });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginEmail, setLoginEmail] = useState("niki@officefresh.bg");
  const [loginPassword, setLoginPassword] = useState("demo123");
  const [loginError, setLoginError] = useState("");
  const [showStrategy, setShowStrategy] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [conversations, mode, loading]);

  const lang = user?.lang || "bg";
  const currentMode = MODES.find(m => m.id === mode);
  const modeLabel = currentMode ? currentMode[lang] : {};
  const msgs = conversations[mode];

  const handleLogin = () => {
    const u = DEMO_USERS[loginEmail];
    if (u && u.password === loginPassword) { setUser({ ...u, email: loginEmail }); setView("dashboard"); setLoginError(""); }
    else setLoginError("Невалиден имейл или парола.");
  };

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    const userMsg = { role: "user", content: msg };
    const newConv = [...conversations[mode], userMsg];
    setConversations(prev => ({ ...prev, [mode]: newConv }));
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ system: buildSystemPrompt(mode, user), messages: newConv })
      });
      if (!res.ok) throw new Error("API error " + res.status);
      const data = await res.json();
      const reply = data?.content?.[0]?.text || data?.error || "⚠️ Празен отговор.";
      setConversations(prev => ({ ...prev, [mode]: [...newConv, { role: "assistant", content: reply }] }));
    } catch { setConversations(prev => ({ ...prev, [mode]: [...newConv, { role: "assistant", content: "⚠️ Грешка. Опитай отново." }] })); }
    finally { setLoading(false); }
  };

  const S = {
    app: { height: "100vh", background: "#07090F", display: "flex", fontFamily: "'Sora', sans-serif", overflow: "hidden", flexDirection: view === "login" ? "column" : "row", alignItems: view === "login" ? "center" : undefined, justifyContent: view === "login" ? "center" : undefined },
  };

  if (view === "login") return (
    <div style={S.app}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&display=swap');*{box-sizing:border-box;margin:0;padding:0}input:focus{outline:none}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#1E2A42;border-radius:2px}`}</style>
      <div style={{ width: "100%", maxWidth: 400, padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <div style={{ fontSize: 26, fontWeight: 800, background: "linear-gradient(135deg, #4F8EF5, #7C6AF7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>LinkBL <span style={{ fontSize: 11, opacity: 0.6 }}>AGENT</span></div>
          <div style={{ color: "#2A3550", fontSize: 12, marginTop: 6 }}>LinkedIn Content Intelligence</div>
        </div>
        <div style={{ background: "#0E1219", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 18, padding: 32 }}>
          <h2 style={{ color: "#E8EDF5", fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Добре дошъл</h2>
          <p style={{ color: "#3D4D68", fontSize: 12, marginBottom: 28 }}>Влез с твоите данни</p>
          {["ИМЕЙЛ", "ПАРОЛА"].map((label, i) => (
            <div key={i} style={{ marginBottom: i === 0 ? 14 : 22 }}>
              <label style={{ display: "block", color: "#3D4D68", fontSize: 10, fontWeight: 700, letterSpacing: 1, marginBottom: 7 }}>{label}</label>
              <input type={i === 1 ? "password" : "text"} value={i === 0 ? loginEmail : loginPassword}
                onChange={e => i === 0 ? setLoginEmail(e.target.value) : setLoginPassword(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
                style={{ width: "100%", background: "#141B26", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 10, padding: "11px 13px", color: "#E8EDF5", fontSize: 13, fontFamily: "inherit" }} />
            </div>
          ))}
          {loginError && <div style={{ color: "#EF4444", fontSize: 12, marginBottom: 14 }}>{loginError}</div>}
          <button onClick={handleLogin} style={{ width: "100%", padding: 13, background: "linear-gradient(135deg, #4F8EF5, #3A6EE0)", border: "none", borderRadius: 11, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Вход →</button>
          <div style={{ marginTop: 18, padding: "10px 12px", background: "rgba(79,142,245,0.05)", borderRadius: 8, border: "1px solid rgba(79,142,245,0.1)" }}>
            <div style={{ color: "#2A3550", fontSize: 10, marginBottom: 3 }}>ДЕМО ДОСТЪП</div>
            <div style={{ color: "#3D4D68", fontSize: 11 }}>niki@officefresh.bg · demo123</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ height: "100vh", background: "#07090F", display: "flex", fontFamily: "'Sora', sans-serif", overflow: "hidden" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&display=swap');*{box-sizing:border-box;margin:0;padding:0}::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#1A2540;border-radius:2px}textarea,input{font-family:'Sora',sans-serif}textarea:focus,input:focus{outline:none}@keyframes bounce{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}`}</style>

      {/* SIDEBAR */}
      <div style={{ width: 210, background: "#080C15", borderRight: "1px solid rgba(255,255,255,0.04)", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "20px 18px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
          <div style={{ fontSize: 17, fontWeight: 800, background: "linear-gradient(135deg, #4F8EF5, #7C6AF7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>LinkBL</div>
          <div style={{ color: "#1E2A3A", fontSize: 9, fontWeight: 700, letterSpacing: 2 }}>AGENT</div>
        </div>
        <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#0F1830", border: "1px solid rgba(79,142,245,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "#4F8EF5" }}>{user.initials}</div>
            <div>
              <div style={{ color: "#C0CBDF", fontSize: 11, fontWeight: 600 }}>{user.name}</div>
              <div style={{ color: "#2A3550", fontSize: 9 }}>{user.company}</div>
            </div>
          </div>
        </div>
        <nav style={{ flex: 1, padding: "14px 10px" }}>
          <div style={{ color: "#1E2A3A", fontSize: 9, fontWeight: 700, letterSpacing: 1.5, padding: "0 8px", marginBottom: 8 }}>РЕЖИМ</div>
          {MODES.map(m => {
            const active = mode === m.id;
            return (
              <button key={m.id} onClick={() => setMode(m.id)} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "9px 10px", borderRadius: 9, background: active ? "rgba(79,142,245,0.1)" : "transparent", border: active ? "1px solid rgba(79,142,245,0.2)" : "1px solid transparent", cursor: "pointer", marginBottom: 3, textAlign: "left" }}>
                <span style={{ fontSize: 13, color: active ? "#4F8EF5" : "#2A3550" }}>{m.icon}</span>
                <div>
                  <div style={{ color: active ? "#C0CBDF" : "#4D5E7A", fontSize: 11, fontWeight: 600 }}>{m[lang].label}</div>
                  <div style={{ color: "#1A2535", fontSize: 9 }}>{m[lang].desc}</div>
                </div>
              </button>
            );
          })}
        </nav>
        <div style={{ padding: "0 10px 8px" }}>
          <button onClick={() => setShowStrategy(!showStrategy)} style={{ width: "100%", padding: "8px 10px", background: showStrategy ? "rgba(245,166,35,0.07)" : "transparent", border: `1px solid ${showStrategy ? "rgba(245,166,35,0.2)" : "rgba(255,255,255,0.04)"}`, borderRadius: 9, cursor: "pointer", color: showStrategy ? "#F5A623" : "#2A3550", fontSize: 10, fontWeight: 600, fontFamily: "inherit", textAlign: "left" }}>
            ⊙ {lang === "bg" ? "Стратегия" : "Strategy"}
          </button>
        </div>
        <div style={{ padding: "0 10px 16px" }}>
          <button onClick={() => { setUser(null); setView("login"); }} style={{ width: "100%", padding: "7px 10px", background: "none", border: "none", color: "#1E2A3A", fontSize: 10, cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>← Изход</button>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {showStrategy && (
          <div style={{ background: "#090D18", borderBottom: "1px solid rgba(245,166,35,0.12)", padding: "12px 22px", maxHeight: 160, overflowY: "auto" }}>
            <div style={{ color: "#F5A623", fontSize: 10, fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>СТРАТЕГИЯ — {user.company.toUpperCase()}</div>
            <pre style={{ color: "#3A4D68", fontSize: 10, lineHeight: 1.7, whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{user.strategy || "Няма стратегия."}</pre>
          </div>
        )}

        <div style={{ padding: "15px 24px", borderBottom: "1px solid rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 16, color: "#4F8EF5" }}>{currentMode?.icon}</span>
              <h1 style={{ color: "#E8EDF5", fontSize: 15, fontWeight: 700 }}>{modeLabel.label}</h1>
            </div>
            <p style={{ color: "#2A3550", fontSize: 11, marginTop: 1 }}>{modeLabel.desc}</p>
          </div>
          <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
            <div style={{ display: "flex", background: "#0E1219", borderRadius: 7, border: "1px solid rgba(255,255,255,0.05)", overflow: "hidden" }}>
              {["bg", "en"].map(l => (
                <button key={l} onClick={() => setUser(prev => ({ ...prev, lang: l }))} style={{ padding: "5px 10px", background: user.lang === l ? "rgba(79,142,245,0.15)" : "none", border: "none", color: user.lang === l ? "#4F8EF5" : "#2A3550", fontSize: 10, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>{l.toUpperCase()}</button>
              ))}
            </div>
            {msgs.length > 0 && <button onClick={() => setConversations(prev => ({ ...prev, [mode]: [] }))} style={{ padding: "5px 10px", background: "none", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 7, color: "#2A3550", fontSize: 10, cursor: "pointer", fontFamily: "inherit" }}>{lang === "bg" ? "нов чат" : "new chat"}</button>}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>
          {msgs.length === 0 ? (
            <div style={{ paddingTop: 16 }}>
              <div style={{ color: "#1A2535", fontSize: 12, marginBottom: 16 }}>{lang === "bg" ? "Опитай едно от тези:" : "Try one of these:"}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7, maxWidth: 500 }}>
                {currentMode?.starters[lang].map((s, i) => (
                  <button key={i} onClick={() => sendMessage(s)} style={{ background: "#0E1219", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 11, padding: "11px 14px", textAlign: "left", color: "#4D5E7A", fontSize: 12, cursor: "pointer", fontFamily: "inherit", lineHeight: 1.5 }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(79,142,245,0.25)"; e.currentTarget.style.color = "#7A8DA8"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#4D5E7A"; }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              {msgs.map((msg, i) => <Message key={i} msg={msg} mode={mode} lang={lang} />)}
              {loading && (
                <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, #4F8EF5, #7C6AF7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "#fff", flexShrink: 0 }}>L</div>
                  <div style={{ background: "rgba(20,28,48,0.9)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "4px 14px 14px 14px", padding: "12px 16px", display: "flex", gap: 4, alignItems: "center" }}>
                    {[0, 1, 2].map(i => <div key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: "#4F8EF5", animation: `bounce 1.2s ${i * 0.2}s infinite` }} />)}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <div style={{ padding: "12px 24px 16px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end", background: "#0E1219", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "10px 14px" }}>
            <textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
              onInput={e => { e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 110) + "px"; }}
              placeholder={mode === "writer" ? (lang === "bg" ? "Дай ми идея, тема или опиши поста..." : "Give me an idea, topic, or describe the post...") : mode === "carousel" ? (lang === "bg" ? "Постави текст или тема за карусел..." : "Paste text or topic for carousel...") : (lang === "bg" ? "Постави статистики или задай въпрос..." : "Paste stats or ask a question...")}
              rows={1} style={{ flex: 1, background: "none", border: "none", color: "#C0CBDF", fontSize: 13, resize: "none", lineHeight: 1.6, maxHeight: 110, overflowY: "auto", fontFamily: "inherit" }} />
            <button onClick={() => sendMessage()} disabled={!input.trim() || loading}
              style={{ width: 34, height: 34, borderRadius: 9, flexShrink: 0, background: input.trim() && !loading ? "linear-gradient(135deg, #4F8EF5, #3A6EE0)" : "rgba(255,255,255,0.04)", border: "none", cursor: input.trim() && !loading ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>
              <span style={{ color: input.trim() && !loading ? "#fff" : "#1E2A3A" }}>↑</span>
            </button>
          </div>
          <div style={{ color: "#141E2C", fontSize: 9, textAlign: "center", marginTop: 6 }}>Enter = изпрати · Shift+Enter = нов ред</div>
        </div>
      </div>
    </div>
  );
}
