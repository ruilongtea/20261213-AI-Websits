const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".product-card");
const bagCount = document.querySelector(".bag-count");
const toast = document.querySelector(".toast");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
let count = 0;

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    const category = tab.dataset.category;

    cards.forEach((card) => {
      card.classList.toggle("hidden", category !== "all" && card.dataset.category !== category);
    });
  });
});

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    bagCount.textContent = String(count);
    button.classList.add("added");
    toast.textContent = `${button.dataset.name} 已加入購物袋`;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 1800);
  });
});

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
});
