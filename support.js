const faqItems = document.querySelectorAll(".faq-item");
const faqSearch = document.querySelector("#faqSearch");
const searchResult = document.querySelector("#searchResult");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    const isOpen = item.classList.toggle("open");
    question.setAttribute("aria-expanded", String(isOpen));
  });
});

faqSearch.addEventListener("input", () => {
  const keyword = faqSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  faqItems.forEach((item) => {
    const text = `${item.dataset.search} ${item.textContent}`.toLowerCase();
    const matches = !keyword || text.includes(keyword);
    item.classList.toggle("hidden", !matches);
    if (matches) visibleCount += 1;
  });

  searchResult.textContent = keyword
    ? `找到 ${visibleCount} 個相關問題`
    : "";
});

const chatWindow = document.querySelector("#chatWindow");
const chatButton = document.querySelector("#chatButton");
const closeChat = document.querySelector("#closeChat");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const chatMessages = document.querySelector("#chatMessages");

chatButton.addEventListener("click", () => {
  chatWindow.classList.add("open");
  chatWindow.setAttribute("aria-hidden", "false");
  chatInput.focus();
});

closeChat.addEventListener("click", () => {
  chatWindow.classList.remove("open");
  chatWindow.setAttribute("aria-hidden", "true");
  chatButton.focus();
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;

  const userMessage = document.createElement("div");
  userMessage.className = "message user";
  userMessage.textContent = message;
  chatMessages.appendChild(userMessage);
  chatInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;

  window.setTimeout(() => {
    const botMessage = document.createElement("div");
    botMessage.className = "message bot";
    botMessage.textContent = "謝謝您的詢問！目前客服已收到訊息，我們將盡快協助您。";
    chatMessages.appendChild(botMessage);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 600);
});
