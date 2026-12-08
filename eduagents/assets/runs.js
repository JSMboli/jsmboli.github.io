"use strict";

const filters = document.querySelector(".filters");
const cards = [...document.querySelectorAll(".run")];
const count = document.querySelector("#count");
filters.hidden = false;
filters.addEventListener("click", (event) => {
  const selected = event.target.closest("[data-filter]");
  if (!selected) return;
  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", button === selected);
  }
  for (const card of cards) {
    card.hidden = selected.dataset.filter !== "all" && card.dataset.kind !== selected.dataset.filter;
  }
  const visible = cards.filter((card) => !card.hidden).length;
  count.textContent = visible + (visible === 1 ? " example" : " examples");
});

const modal = document.querySelector("#screenshot-reader");
if (typeof modal.showModal === "function") {
  const title = modal.querySelector("h2");
  const image = modal.querySelector("img");
  const close = modal.querySelector("button");
  let trigger;
  for (const link of document.querySelectorAll("[data-image]")) {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      trigger = link;
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      title.textContent = link.closest(".run").querySelector("h2").textContent;
      modal.querySelector(".original").href = link.href;
      modal.showModal();
      close.focus();
    });
  }
  function dismiss(event) {
    event.preventDefault();
    modal.close();
    trigger.focus();
  }
  close.addEventListener("click", dismiss);
  modal.addEventListener("cancel", dismiss);
}

const quiz = document.querySelector("#quiz-demo");
const fieldset = quiz.querySelector("fieldset");
const check = quiz.querySelector("[type=submit]");
const reset = quiz.querySelector("[type=reset]");
const result = quiz.querySelector(".quiz-result");
quiz.hidden = false;
quiz.addEventListener("submit", (event) => {
  event.preventDefault();
  if (fieldset.disabled) return;
  const value = new FormData(quiz).get("answer");
  if (!value) return;
  result.textContent = value === "5" ? "Correct. Adding three to two gives five." :
    "You selected " + value + ". The correct answer is 5. Adding three to two gives five.";
  result.hidden = false;
  fieldset.disabled = true;
  check.hidden = true;
  reset.hidden = false;
  reset.focus();
});
quiz.addEventListener("reset", () => {
  fieldset.disabled = false;
  check.hidden = false;
  reset.hidden = true;
  result.hidden = true;
  quiz.querySelector("input").focus();
});
