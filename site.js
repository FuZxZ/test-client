"use strict";
const get = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const mobileLink = "https://fuzxz.github.io/test-client/#android";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const sessionPrefs = new Map();
function preference(key, value) {
  if (value !== undefined) sessionPrefs.set(key, value);
  try {
    if (value === undefined) return localStorage.getItem("test-client." + key);
    localStorage.setItem("test-client." + key, value);
  } catch {
    return sessionPrefs.get(key);
  }
}
function press(button, on) {
  button.setAttribute("aria-pressed", String(on));
}
function motion() {
  const off = reduced.matches || preference("motion") === "off";
  root.classList.toggle("still", off);
  const button = get("#motion");
  button.disabled = reduced.matches;
  button.textContent = reduced.matches
    ? "Анимации отключены в системе"
    : off
      ? "Анимации выключены"
      : "Анимации включены";
  press(button, !off);
}
get("#motion").onclick = () => {
  preference("motion", root.classList.contains("still") ? "on" : "off");
  motion();
};
reduced.addEventListener("change", motion);
motion();

const swatches = all("[data-skin]");
function skin(selected) {
  const id = selected.dataset.skin;
  root.dataset.theme = id;
  root.style.setProperty("--land", 'url("assets/scene' + id + '.webp")');
  root.style.setProperty("--sky", 'url("assets/sky' + id + '.webp")');
  for (const button of swatches) press(button, button === selected);
  get("#theme").title = "Тема «" + selected.title + "». Выбрать следующую";
}
skin(
  swatches.find((button) => button.dataset.skin === preference("theme")) ||
    swatches[0],
);
for (const button of swatches)
  button.onclick = () => {
    skin(button);
    preference("theme", button.dataset.skin);
  };
get("#theme").onclick = () => {
  const current = swatches.findIndex(
    (b) => b.dataset.skin === root.dataset.theme,
  );
  swatches[(current + 1) % swatches.length].click();
};
for (let i = 0; i < 32; i++) {
  const spark = document.createElement("i");
  spark.style.top = ((i * 31.7) % 48) + "%";
  spark.style.left = ((i * 17.9) % 100) + "%";
  spark.style.animationDelay = "-" + i * 0.57 + "s";
  get(".dust").append(spark);
}
const menu = get("#links"),
  burger = get(".burger");
function showMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
}
burger.onclick = () => showMenu(!menu.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!burger.contains(e.target)) showMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    showMenu(false);
    burger.focus();
  }
});
const modal = get("#modal");
function openPanel(demo) {
  get("#demoPanel").hidden = !demo;
  get("#qrPanel").hidden = demo;
  get("#copyStatus").textContent = "";
  modal.setAttribute(
    "aria-label",
    demo ? "Демонстрация клиента" : "Загрузка на Android",
  );
  modal.showModal();
}
get("#info").onclick = () => openPanel(true);
for (const button of all(".qr-open")) button.onclick = () => openPanel(false);
for (const button of all(".close")) button.onclick = () => modal.close();
get("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(mobileLink);
    get("#copyStatus").textContent = "Ссылка скопирована";
  } catch {
    get("#copyStatus").textContent = mobileLink;
  }
};

// The preview uses a fixed local dataset. No requests to the demo locations.
const servers = [
  ["de", "Германия", 49],
  ["nl", "Нидерланды", 61],
  ["fr", "Франция", 73],
  ["gb", "Великобритания", 79],
  ["fi", "Финляндия", 51],
  ["se", "Швеция", 54],
  ["us", "США", 118],
  ["cz", "Чехия", 69],
];
const rows = get("#servers"),
  search = get(".search input"),
  favorites = get("#favorites");
const pins = new Set();
let selected = servers[0],
  onlyPins = false,
  started = 0,
  timer;
const connect = get("#connect"),
  hint = get("#hint");
function clock() {
  const elapsed = Math.floor((Date.now() - started) / 1000);
  get("#time").textContent = [Math.floor(elapsed / 60), elapsed % 60]
    .map((x) => String(x).padStart(2, "0"))
    .join(":");
}
function setDemo(on) {
  clearInterval(timer);
  started = on ? Date.now() : 0;
  get(".demo").classList.toggle("online", on);
  get("#state").textContent = on ? "Демо включено" : "Отключено";
  connect.querySelector("span").textContent = on ? "Отключить" : "Подключить";
  hint.textContent = on
    ? "Это демо. Ваш трафик не изменился."
    : "Демо без подключения к сети";
  if (on) {
    clock();
    timer = setInterval(clock, 1000);
  } else get("#time").textContent = "";
}
connect.onclick = () => setDemo(!started);
const proxyText = get("#routeText").textContent;
for (const button of all("[data-mode],[data-route]"))
  button.onclick = () => {
    const mode = button.dataset.mode || button.dataset.route;
    if (started) setDemo(false);
    for (const b of all("[data-mode],[data-route]"))
      press(b, (b.dataset.mode || b.dataset.route) === mode);
    get(".map").classList.toggle("tun", mode === "tun");
    get(".map span").textContent = mode === "tun" ? "Приложения" : "Браузер";
    get("#routeText").textContent =
      mode === "tun"
        ? "TUN направляет через VPN и трафик программ, которые игнорируют системный прокси. При выборе режима Windows запросит права администратора."
        : proxyText;
    hint.textContent =
      mode === "tun"
        ? "Демо TUN · на Windows нужны права администратора"
        : "Демо · приложения с поддержкой системного прокси";
  };
function render() {
  const term = search.value.trim().toLowerCase();
  const list = servers.filter(
    ([id, name]) =>
      (!onlyPins || pins.has(id)) &&
      (name + " " + id).toLowerCase().includes(term),
  );
  list.sort(([a], [b]) => Number(pins.has(b)) - Number(pins.has(a)));
  get("#amount").textContent = list.length;
  const frag = document.createDocumentFragment();
  if (!list.length) {
    const msg = document.createElement("p");
    msg.className = "empty";
    msg.textContent = term
      ? "Попробуйте другую страну"
      : "Отметьте сервер звёздочкой в общем списке";
    frag.append(msg);
  }
  for (const server of list) {
    const [id, name, ms] = server;
    const row = get("#serverRow").content.firstElementChild.cloneNode(true);
    const pick = row.querySelector(".pick"),
      star = row.querySelector(".star");
    row.querySelector("img").src = "assets/" + id + ".png";
    row.querySelector("span").textContent = name;
    row.querySelector("small").textContent = ms + " мс";
    press(pick, server === selected);
    press(star, pins.has(id));
    star.setAttribute(
      "aria-label",
      (pins.has(id) ? "Убрать из избранного · " : "В избранное · ") + name,
    );
    star.dataset.id = id;
    star.onclick = () => {
      if (pins.has(id)) pins.delete(id);
      else {
        pins.add(id);
        rows.scrollTop = 0;
      }
      render();
      (get('.star[data-id="' + id + '"]') || favorites).focus({
        preventScroll: true,
      });
    };
    pick.onclick = () => {
      if (started && selected !== server) setDemo(false);
      selected = server;
      get("#country").textContent = name;
      for (const b of all(".pick")) press(b, b === pick);
    };
    frag.append(row);
  }
  rows.replaceChildren(frag);
}
favorites.onclick = () => {
  onlyPins = !onlyPins;
  press(favorites, onlyPins);
  rows.scrollTop = 0;
  render();
};
search.oninput = () => {
  rows.scrollTop = 0;
  render();
};
get("#ping").onclick = () => {
  const button = get("#ping");
  button.disabled = true;
  button.classList.add("busy");
  hint.textContent = "Демонстрационный замер…";
  setTimeout(() => {
    for (const server of servers)
      server[2] = Math.max(
        28,
        Math.min(160, server[2] + Math.round(Math.random() * 14) - 7),
      );
    button.classList.remove("busy");
    button.disabled = false;
    hint.textContent = "Пример задержек · без сетевых запросов";
    render();
  }, 650);
};
render();
const tile = get("#tile");
tile.onclick = () => press(tile, tile.getAttribute("aria-pressed") !== "true");

const choose = get("#choose"),
  file = get("#file"),
  result = get("#result");
choose.onclick = () => file.click();
file.onchange = async () => {
  const upload = file.files[0];
  if (!upload) return;
  file.value = "";
  if (!crypto.subtle) {
    result.textContent = "Для проверки откройте сайт через HTTPS.";
    return;
  }
  if (upload.size > 64 * 1024 * 1024) {
    result.textContent =
      "Размер превышает 64 МБ. Выберите установщик этой версии.";
    return;
  }
  result.textContent = "Вычисляем SHA-256…";
  choose.disabled = true;
  try {
    const digest = await crypto.subtle.digest(
      "SHA-256",
      await upload.arrayBuffer(),
    );
    const hash = Array.from(new Uint8Array(digest), (n) =>
      n.toString(16).padStart(2, "0"),
    ).join("");
    const match = all(".hash code").findIndex(
      (c) => c.textContent.trim() === hash,
    );
    result.textContent =
      match === -1
        ? "Сумма не совпала. Не запускайте файл. Скачайте эту версию с GitHub."
        : "Сумма совпала · " + (match === 0 ? "Windows" : "Android");
  } catch {
    result.textContent = "Не удалось прочитать файл. Выберите его ещё раз.";
  } finally {
    choose.disabled = false;
  }
};
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add("appear");
        observer.unobserve(entry.target);
      }
  });
  for (const el of all(".reveal")) observer.observe(el);
}
