const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const openStatus = document.querySelector("#openStatus");

navToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  window.lucide?.createIcons();
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
    if (navToggle) {
      navToggle.innerHTML = '<i data-lucide="menu"></i>';
      window.lucide?.createIcons();
    }
  });
});

function updateOpenStatus() {
  if (!openStatus) return;

  const now = new Date();
  const osloTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Oslo",
    hour: "numeric",
    minute: "numeric",
    hour12: false
  }).formatToParts(now);

  const hour = Number(osloTime.find((part) => part.type === "hour")?.value ?? 0);
  const minute = Number(osloTime.find((part) => part.type === "minute")?.value ?? 0);
  const minutes = hour * 60 + minute;
  const isOpen = minutes >= 7 * 60 && minutes < 23 * 60;

  openStatus.classList.toggle("is-open", isOpen);
  openStatus.classList.toggle("is-closed", !isOpen);
  openStatus.innerHTML = isOpen
    ? '<i data-lucide="clock"></i> Åpent nå til 23'
    : '<i data-lucide="clock"></i> Stengt nå, åpner 07';
  window.lucide?.createIcons();
}

window.addEventListener("load", () => {
  window.lucide?.createIcons();
  updateOpenStatus();
});
