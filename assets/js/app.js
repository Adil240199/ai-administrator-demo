"use strict";
/* AI Administrator — browser simulation. All data fictional.
   Languages: EN default, EN|RU switcher, full match (DEMO-RULES §1).
   Chat messages are stored as render functions so a language switch
   re-renders the whole conversation without losing scenario state. */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const LANG_KEY = "ai-admin-demo-lang";

const STRINGS = {
  en: {
    title: "AI Administrator — demo by Adil",
    metaDesc: "Browser simulation of an AI administrator for small businesses: answers clients and books appointments in messengers. Demo data is fictional.",
    skip: "Skip to the demo",
    logoSub: "· AI Administrator",
    logoAria: "Adil — AI Administrator demo, back to top",
    navAria: "Sections", navDemo: "Live demo", navFeatures: "Features", navChannels: "Channels",
    tryDemo: "Try the demo",
    badge: "✦ AI front desk for small business",
    h1: "Never miss a client.<br>Bookings while you work.",
    heroSub: "An AI administrator answers questions about services, prices and opening hours, and books appointments right in the messenger — so no enquiry waits until you are free.",
    ctaTry: "Try the live demo", ctaFeatures: "See features",
    heroNote: "Browser simulation · fictional demo data · no real booking is made",
    floatNewBooking: "New booking", floatConfirmed: "Confirmed ✓",
    floatBookingDetail: "Haircut · tomorrow 11:30<br>added to the calendar",
    floatChip: "Demo scenario",
    floatQuestion: "✦ Client question", floatAnswered: "Answered<br>in seconds",
    floatAnsweredSmall: "Price, hours and location —<br>without waiting for you",
    business: "Adil Barbershop",
    channelOnline: "AI administrator · online",
    channelVia: (name) => `AI administrator · via ${name}`,
    demoTag: "DEMO", channelsAria: "Choose a channel", website: "Website",
    msgLabel: "Message", msgPlaceholder: "Ask about prices, hours, booking…", sendAria: "Send message",
    chatFoot: "Simulation with fictional data. The example business, prices and slots are made up.",
    featBadge: "What it does",
    featH2: "An AI administrator,<br>effortless for your clients",
    featSub: "It adapts to any small business — a barbershop is just the example in this demo. Salons, clinics, studios and shops work the same way.",
    card1t: "Answers 24/7", card1p: "Clients get a reply at night, on weekends and while you are busy with another customer.",
    card2t: "Booking without double-booking", card2p: "It offers only free slots and confirms the appointment, so two clients never land on the same time.",
    card3t: "Messaging channels", card3p: "WhatsApp, Viber, Messenger, Instagram and your website — clients write where they already are.",
    card4t: "Prices, hours, location", card4p: "The everyday questions are answered instantly from your real price list and schedule.",
    card5t: "Handover to a manager", card5p: "Anything unusual is passed to a human with the conversation history, nothing gets lost.",
    card6t: "Adapts to any business", card6p: "Services, prices and rules are set up for your business — not a template chat script.",
    ctaTitle: "Want this for your business?",
    ctaText: "See more projects and get in touch on the portfolio site.",
    footerText: "AI Administrator — demo by Adil. Browser simulation, fictional data, no real booking.",
    /* chat */
    greet: "Hello! I am the AI administrator of <b>Adil Barbershop</b> (demo). I can show prices and opening hours, or book you an appointment. What would you like?",
    qBook: "Book an appointment", qHours: "Opening hours", qPrices: "Price list",
    qRestart: "↺ Start over", qMenu: "Main menu",
    hours: "We are open <b>Mon–Sat, 9:00–20:00</b>. Sunday is a day off.<br>Want me to book you in?",
    pricesIntro: "Here is the price list (demo data):", pricesOutro: "Shall I book an appointment?",
    whichService: "Of course. Which service would you like?",
    freeSlots: (service, time) => `Free slots for <b>${service}</b> (${time}). Which time suits you?`,
    noSlots: "All demo slots for this service are taken. Pick another service?",
    confirmQ: (service, slot, price) => `Please confirm: <b>${service}</b>, ${slot}, ${price}.`,
    qConfirm: "Confirm booking", qAnotherTime: "Choose another time",
    confirmedTitle: "Booking confirmed",
    confirmedNote: "Demo only — no real appointment was made. The slot is now taken in this simulation, so it cannot be double-booked.",
    address: "We are at <b>12 Demo Street</b> (fictional address for this simulation). Want to book a visit?",
    fallback: "I can help with prices, opening hours and booking. In a real setup I would pass anything unusual to a manager with our chat history.",
    channelSwitched: (name) => `You are now chatting via <b>${name}</b>. Same administrator, same booking — the channel is up to the client.`,
    today: "Today", tomorrow: "Tomorrow",
    services: [
      { name: "Haircut", time: "45 min" },
      { name: "Haircut + beard", time: "75 min" },
      { name: "Beard trim", time: "30 min" },
    ],
  },
  ru: {
    title: "AI-администратор — демо от Adil",
    metaDesc: "Симуляция AI-администратора для малого бизнеса в браузере: отвечает клиентам и записывает на приём в мессенджерах. Данные демо вымышленные.",
    skip: "Перейти к демо",
    logoSub: "· AI-администратор",
    logoAria: "Adil — демо AI-администратора, наверх",
    navAria: "Разделы", navDemo: "Живое демо", navFeatures: "Возможности", navChannels: "Каналы",
    tryDemo: "Попробовать демо",
    badge: "✦ AI-администратор для малого бизнеса",
    h1: "Не теряйте клиентов.<br>Запись, пока вы работаете.",
    heroSub: "AI-администратор отвечает на вопросы об услугах, ценах и часах работы и записывает клиентов прямо в мессенджере — ни одна заявка не ждёт, пока вы освободитесь.",
    ctaTry: "Попробовать живое демо", ctaFeatures: "Смотреть возможности",
    heroNote: "Симуляция в браузере · вымышленные данные демо · реальная запись не создаётся",
    floatNewBooking: "Новая запись", floatConfirmed: "Записано ✓",
    floatBookingDetail: "Стрижка · завтра 11:30<br>добавлено в календарь",
    floatChip: "Сценарий демо",
    floatQuestion: "✦ Вопрос клиента", floatAnswered: "Ответ<br>за секунды",
    floatAnsweredSmall: "Цена, часы и адрес —<br>без ожидания вас",
    business: "Барбершоп Adil",
    channelOnline: "AI-администратор · в сети",
    channelVia: (name) => `AI-администратор · через ${name}`,
    demoTag: "ДЕМО", channelsAria: "Выберите канал", website: "Сайт",
    msgLabel: "Сообщение", msgPlaceholder: "Спросите о ценах, часах, записи…", sendAria: "Отправить сообщение",
    chatFoot: "Симуляция с вымышленными данными. Пример бизнеса, цены и слоты придуманы.",
    featBadge: "Что он умеет",
    featH2: "AI-администратор,<br>удобный для ваших клиентов",
    featSub: "Он адаптируется под любой малый бизнес — барбершоп здесь только пример. Салоны, клиники, студии и магазины работают так же.",
    card1t: "Отвечает 24/7", card1p: "Клиенты получают ответ ночью, в выходные и пока вы заняты другим посетителем.",
    card2t: "Запись без двойных броней", card2p: "Предлагает только свободные слоты и подтверждает запись, поэтому два клиента не попадут на одно время.",
    card3t: "Каналы сообщений", card3p: "WhatsApp, Viber, Messenger, Instagram и ваш сайт — клиенты пишут там, где им удобно.",
    card4t: "Цены, часы, адрес", card4p: "Повседневные вопросы получают мгновенный ответ по вашему реальному прайсу и расписанию.",
    card5t: "Передача менеджеру", card5p: "Всё нестандартное передаётся человеку вместе с историей переписки, ничего не теряется.",
    card6t: "Адаптируется под бизнес", card6p: "Услуги, цены и правила настраиваются под ваш бизнес — это не шаблонный скрипт чата.",
    ctaTitle: "Хотите так же для своего бизнеса?",
    ctaText: "Посмотрите другие проекты и напишите мне на сайте портфолио.",
    footerText: "AI-администратор — демо от Adil. Симуляция в браузере, вымышленные данные, реальная запись не создаётся.",
    /* chat */
    greet: "Здравствуйте! Я AI-администратор <b>барбершопа Adil</b> (демо). Могу показать цены и часы работы или записать вас на приём. Что вас интересует?",
    qBook: "Записаться на приём", qHours: "Часы работы", qPrices: "Прайс",
    qRestart: "↺ Начать заново", qMenu: "Главное меню",
    hours: "Мы открыты <b>пн–сб, 9:00–20:00</b>. Воскресенье — выходной.<br>Записать вас?",
    pricesIntro: "Вот прайс (данные демо):", pricesOutro: "Записать вас на приём?",
    whichService: "Конечно. Какая услуга вам нужна?",
    freeSlots: (service, time) => `Свободные слоты: <b>${service}</b> (${time}). Какое время удобно?`,
    noSlots: "Все слоты демо для этой услуги заняты. Выбрать другую услугу?",
    confirmQ: (service, slot, price) => `Подтвердите, пожалуйста: <b>${service}</b>, ${slot}, ${price}.`,
    qConfirm: "Подтвердить запись", qAnotherTime: "Выбрать другое время",
    confirmedTitle: "Запись подтверждена",
    confirmedNote: "Только демо — реальная запись не создана. Слот теперь занят в этой симуляции, поэтому двойная бронь невозможна.",
    address: "Мы находимся по адресу <b>ул. Демо, 12</b> (вымышленный адрес для этой симуляции). Записать вас на визит?",
    fallback: "Я могу помочь с ценами, часами работы и записью. В реальной настройке всё нестандартное я передам менеджеру вместе с историей нашего чата.",
    channelSwitched: (name) => `Теперь вы общаетесь через <b>${name}</b>. Тот же администратор, та же запись — канал выбирает клиент.`,
    today: "Сегодня", tomorrow: "Завтра",
    services: [
      { name: "Стрижка", time: "45 мин" },
      { name: "Стрижка + борода", time: "75 мин" },
      { name: "Оформление бороды", time: "30 мин" },
    ],
  },
};

const PRICES = ["€25", "€38", "€15"];
const SLOTS = [
  { day: "today", time: "14:30" }, { day: "today", time: "16:00" },
  { day: "today", time: "18:30" }, { day: "tomorrow", time: "10:00" },
  { day: "tomorrow", time: "11:30" }, { day: "tomorrow", time: "15:00" },
];

let lang = "en";
try { if (localStorage.getItem(LANG_KEY) === "ru") lang = "ru"; } catch (e) { /* private mode */ }
const t = () => STRINGS[lang];
const slotLabel = (s) => `${t()[s.day]} ${s.time}`;
const channelName = (id) => (id === "Website" ? t().website : id);

/* Reveal on scroll */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const body = document.getElementById("chatBody");
const quick = document.getElementById("quickReplies");
const form = document.getElementById("chatForm");
const input = document.getElementById("chatText");
const channelLabel = document.getElementById("chatChannel");
const businessLabel = document.getElementById("chatBusiness");

/* Scenario state — survives language switches */
let messages = [];        // {who, html: (strings) => html}
let step = { name: "menu" };
let booked = new Set();   // "serviceId|day time"
let channel = "WhatsApp";
let channelTouched = false;
let busy = false;
let typing = false;

function renderChat() {
  const live = body.getAttribute("aria-live");
  body.removeAttribute("aria-live");
  body.innerHTML = "";
  messages.forEach((m) => {
    const div = document.createElement("div");
    div.className = "msg " + m.who;
    div.innerHTML = m.html(t());
    body.appendChild(div);
  });
  if (typing) {
    const div = document.createElement("div");
    div.className = "msg bot typing";
    div.innerHTML = "<i></i><i></i><i></i>";
    body.appendChild(div);
  }
  body.scrollTop = body.scrollHeight;
  if (live) body.setAttribute("aria-live", live);
}

function pushUser(htmlFn) { messages.push({ who: "user", html: htmlFn }); renderChat(); }

function botRespond(htmlFn, nextStep) {
  busy = true; typing = true; renderChat(); renderQuick();
  setTimeout(() => {
    typing = false; busy = false;
    messages.push({ who: "bot", html: htmlFn });
    if (nextStep) step = nextStep;
    renderChat(); renderQuick();
  }, reduceMotion ? 60 : 750);
}

function freeSlots(serviceId) {
  return SLOTS.filter((s) => !booked.has(serviceId + "|" + s.day + " " + s.time)).slice(0, 4);
}

function quickItems() {
  const s = t();
  if (busy) return [];
  if (step.name === "service") {
    return [
      ...s.services.map((svc, i) => [`${svc.name} · ${PRICES[i]}`, () => {
        pushUser((x) => x.services[i].name);
        const slots = freeSlots(i);
        if (!slots.length) botRespond((x) => x.noSlots, { name: "menu" });
        else botRespond((x) => x.freeSlots(x.services[i].name, x.services[i].time), { name: "slot", serviceId: i });
      }]),
      [s.qMenu, () => goMenu()],
    ];
  }
  if (step.name === "slot") {
    const i = step.serviceId;
    return [
      ...freeSlots(i).map((slot) => [slotLabel(slot), () => {
        pushUser((x) => `${x[slot.day]} ${slot.time}`);
        botRespond((x) => x.confirmQ(x.services[i].name, `${x[slot.day]} ${slot.time}`, PRICES[i]),
          { name: "confirm", serviceId: i, slot });
      }]),
      [s.qMenu, () => goMenu()],
    ];
  }
  if (step.name === "confirm") {
    const { serviceId: i, slot } = step;
    return [
      [s.qConfirm, () => {
        pushUser((x) => x.qConfirm);
        booked.add(i + "|" + slot.day + " " + slot.time);
        botRespond((x) =>
          `<span class="confirmed"><span class="ok">✓</span><span><b>${x.confirmedTitle}</b><br>${x.services[i].name} · ${x[slot.day]} ${slot.time} · ${PRICES[i]}<br><small>${x.confirmedNote}</small></span></span>`,
          { name: "menu" });
      }],
      [s.qAnotherTime, () => {
        pushUser((x) => x.qAnotherTime);
        botRespond((x) => x.freeSlots(x.services[i].name, x.services[i].time), { name: "slot", serviceId: i });
      }],
      [s.qMenu, () => goMenu()],
    ];
  }
  const items = [
    [s.qBook, () => { pushUser((x) => x.qBook); botRespond((x) => x.whichService, { name: "service" }); }],
    [s.qHours, () => { pushUser((x) => x.qHours); botRespond((x) => x.hours, { name: "menu" }); }],
    [s.qPrices, () => { pushUser((x) => x.qPrices); botRespond(pricesHtml, { name: "menu" }); }],
  ];
  if (messages.length > 1 || booked.size) items.push([s.qRestart, restart]);
  return items;
}

function pricesHtml(x) {
  const rows = x.services.map((svc, i) =>
    `<div class="price-row"><span>${svc.name} · ${svc.time}</span><b>${PRICES[i]}</b></div>`).join("");
  return `${x.pricesIntro}${rows}${x.pricesOutro}`;
}

function goMenu() {
  pushUser((x) => x.qMenu);
  botRespond((x) => x.greet, { name: "menu" });
}

function restart() {
  messages = []; booked = new Set(); step = { name: "menu" };
  renderChat();
  botRespond((x) => x.greet, { name: "menu" });
}

function renderQuick() {
  quick.innerHTML = "";
  quickItems().forEach(([label, action]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = label;
    b.addEventListener("click", () => { if (!busy) action(); });
    quick.appendChild(b);
  });
}

function answerFreeText(text) {
  const s = text.toLowerCase();
  if (/(price|cost|how much|цена|цены|стоит|сколько)/.test(s)) return botRespond(pricesHtml, { name: "menu" });
  if (/(hour|open|close|час|открыт|закрыт|работаете)/.test(s)) return botRespond((x) => x.hours, { name: "menu" });
  if (/(where|address|location|find|где|адрес|найти)/.test(s)) return botRespond((x) => x.address, { name: "menu" });
  if (/(book|appointment|slot|visit|запис|забронир|визит)/.test(s)) return botRespond((x) => x.whichService, { name: "service" });
  botRespond((x) => x.fallback, { name: "menu" });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text || busy) return;
  input.value = "";
  const safe = text.replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]));
  pushUser(() => safe); // user's own words stay as typed
  answerFreeText(text);
});

/* Channel switcher — preserves scenario step */
document.querySelectorAll(".channels .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    if (chip.dataset.channel === channel && channelTouched) return;
    channel = chip.dataset.channel;
    channelTouched = true;
    document.querySelectorAll(".channels .chip").forEach((c) => {
      const active = c === chip;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-pressed", String(active));
    });
    channelLabel.textContent = t().channelVia(channelName(channel));
    if (!busy) botRespond((x) => x.channelSwitched(channel === "Website" ? x.website : channel), step);
  });
});

/* Language */
function applyLang(next) {
  lang = next;
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* private mode */ }
  const s = t();
  document.documentElement.lang = lang;
  document.title = s.title;
  document.querySelector('meta[name="description"]').setAttribute("content", s.metaDesc);
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = s[el.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = s[el.dataset.i18nHtml]; });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", s[el.dataset.i18nAria]); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.setAttribute("placeholder", s[el.dataset.i18nPh]); });
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    const active = b.dataset.lang === lang;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-pressed", String(active));
  });
  businessLabel.textContent = s.business;
  channelLabel.textContent = channelTouched ? s.channelVia(channelName(channel)) : s.channelOnline;
  renderChat();
  renderQuick();
}
document.querySelectorAll(".lang-switch button").forEach((b) => {
  b.addEventListener("click", () => { if (b.dataset.lang !== lang) applyLang(b.dataset.lang); });
});

/* Start */
applyLang(lang);
botRespond((x) => x.greet, { name: "menu" });
