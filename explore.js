const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".visual-card");
filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const chosen = button.dataset.filter;
    cards.forEach(card => {
      card.classList.toggle("hidden", chosen !== "all" && card.dataset.category !== chosen);
    });
  });
});