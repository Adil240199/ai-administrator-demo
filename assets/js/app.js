"use strict";
/* AI Administrator — browser simulation. All data fictional. */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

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

const SERVICES = [
  { name: "Haircut", price: "€25", time: "45 min" },
  { name: "Haircut + beard", price: "€38", time: "75 min" },
  { name: "Beard trim", price: "€15", time: "30 min" },
];
let booked = new Set();
let pending = null; // {service, slot}
let busy = false;

function scrollChat() { body.scrollTop = body.scrollHeight; }
function addMsg(html, who) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.innerHTML = html;
  body.appendChild(div);
  scrollChat();
  return div;
}
function botSay(html, after) {
  busy = true;
  const typing = addMsg("<i></i><i></i><i></i>", "bot typing");
  setTimeout(() => {
    typing.remove();
    addMsg(html, "bot");
    busy = false;
    if (after) after();
  }, reduceMotion ? 60 : 750);
}
function setQuick(items) {
  quick.innerHTML = "";
  items.forEach(([label, action]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = label;
    b.addEventListener("click", () => { if (!busy) action(label); });
    quick.appendChild(b);
  });
}
function mainMenu() {
  setQuick([
    ["Book an appointment", (l) => { addMsg(l, "user"); chooseService(); }],
    ["Opening hours", (l) => { addMsg(l, "user"); showHours(); }],
    ["Price list", (l) => { addMsg(l, "user"); showPrices(); }],
  ]);
}
function showHours() {
  botSay("We are open <b>Mon–Sat, 9:00–20:00</b>. Sunday is a day off.<br>Want me to book you in?", mainMenu);
}
function showPrices() {
  const rows = SERVICES.map((s) =>
    `<div class="price-row"><span>${s.name} · ${s.time}</span><b>${s.price}</b></div>`).join("");
  botSay(`Here is the price list (demo data):${rows}Shall I book an appointment?`, mainMenu);
}
function chooseService() {
  botSay("Of course. Which service would you like?", () => {
    setQuick(SERVICES.map((s) => [
      `${s.name} · ${s.price}`,
      () => { addMsg(s.name, "user"); chooseSlot(s); },
    ]));
  });
}
function slotsFor(service) {
  const all = ["Today 14:30", "Today 16:00", "Today 18:30", "Tomorrow 10:00", "Tomorrow 11:30", "Tomorrow 15:00"];
  return all.filter((t) => !booked.has(service.name + "|" + t)).slice(0, 4);
}
function chooseSlot(service) {
  const slots = slotsFor(service);
  if (!slots.length) {
    botSay("All demo slots for this service are taken. Pick another service?", mainMenu);
    return;
  }
  botSay(`Free slots for <b>${service.name}</b> (${service.time}). Which time suits you?`, () => {
    setQuick(slots.map((t) => [t, () => { addMsg(t, "user"); confirmBooking(service, t); }]));
  });
}
function confirmBooking(service, slot) {
  pending = { service, slot };
  botSay(`Please confirm: <b>${service.name}</b>, ${slot}, ${service.price}.`, () => {
    setQuick([
      ["Confirm booking", (l) => { addMsg(l, "user"); finishBooking(); }],
      ["Choose another time", (l) => { addMsg(l, "user"); chooseSlot(service); }],
    ]);
  });
}
function finishBooking() {
  if (!pending) return;
  booked.add(pending.service.name + "|" + pending.slot);
  const { service, slot } = pending;
  pending = null;
  botSay(`<span class="confirmed"><span class="ok">✓</span><span><b>Booking confirmed</b><br>${service.name} · ${slot} · ${service.price}<br><small>Demo only — no real appointment was made. The slot is now taken in this simulation, so it cannot be double-booked.</small></span></span>`, mainMenu);
}
function answerFreeText(text) {
  const t = text.toLowerCase();
  if (/(price|cost|how much)/.test(t)) return showPrices();
  if (/(hour|open|close|when)/.test(t)) return showHours();
  if (/(where|address|location|find)/.test(t))
    return botSay("We are at <b>12 Demo Street</b> (fictional address for this simulation). Want to book a visit?", mainMenu);
  if (/(book|appointment|slot|visit)/.test(t)) return chooseService();
  botSay("I can help with prices, opening hours and booking. In a real setup I would pass anything unusual to a manager with our chat history.", mainMenu);
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text || busy) return;
  input.value = "";
  addMsg(text.replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c])), "user");
  setQuick([]);
  answerFreeText(text);
});

/* Channel switcher */
document.querySelectorAll(".channels .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".channels .chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    const name = chip.dataset.channel;
    channelLabel.textContent = `AI administrator · via ${name}`;
    if (!busy) botSay(`You are now chatting via <b>${name}</b>. Same administrator, same booking — the channel is up to the client.`, mainMenu);
  });
});

/* Start */
botSay("Hello! I am the AI administrator of <b>Adil Barbershop</b> (demo). I can show prices and opening hours, or book you an appointment. What would you like?", mainMenu);
