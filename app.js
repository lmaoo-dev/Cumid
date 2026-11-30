const products = {
  bloom: { name: "Little Moments", cover: "bloom", note: "A soft, sage-green place to gather the thoughts that need a little room.", mood: "FOR SLOWER DAYS", back: "little by little<br />is still moving." },
  sunshine: { name: "Sunny Side", cover: "sunshine", note: "A sunny little spot for the good bits, the bright ideas, and everything worth keeping.", mood: "FOR THE GOOD STUFF", back: "keep the good<br />close by." },
  spark: { name: "Wild Notes", cover: "spark", note: "A warm, lively cover for ideas, lists, and thoughts that show up all at once.", mood: "FOR BIG, BRIGHT THOUGHTS", back: "let it out.<br />see where it goes." },
};
const moods = {
  quiet: { id: "bloom", name: "Little Moments", label: "FOR SLOWER DAYS", description: "A soft, sage-green place to gather the thoughts that need a little room." },
  sunny: { id: "sunshine", name: "Sunny Side", label: "FOR THE GOOD STUFF", description: "A sunny little spot for the good bits, the bright ideas, and everything worth keeping." },
  curious: { id: "spark", name: "Wild Notes", label: "FOR BIG, BRIGHT THOUGHTS", description: "A warm, lively cover for ideas, lists, and thoughts that show up all at once." },
};
const bag = [];
const favourites = new Set();
let toastTimer;
const toast = document.querySelector("[data-toast]");
const book = document.querySelector("[data-book]");
const bagDialog = document.querySelector(".bag-dialog");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2300);
}

function setCover(id) {
  const item = products[id];
  document.querySelectorAll("[data-main-cover], [data-match-cover]").forEach((cover) => {
    cover.classList.remove("bloom", "sunshine", "spark");
    cover.classList.add(item.cover);
    const title = cover.querySelector(".cover-title");
    const flower = cover.querySelector(".cover-flower");
    const caption = cover.querySelector(".cover-caption");
    const spark = cover.querySelector(".cover-spark");
    if (title) title.innerHTML = item.name === "Little Moments" ? "little<br />moments" : item.name === "Sunny Side" ? "sunny<br />side" : "wild<br />notes";
    if (flower) flower.textContent = id === "bloom" ? "✿" : id === "sunshine" ? "☼" : "✳";
    if (caption) caption.textContent = "a pocket diary";
    if (spark) spark.textContent = id === "spark" ? "✦" : "✳";
  });
  const backNote = document.querySelector(".back-note");
  if (backNote) backNote.innerHTML = item.back;
  document.querySelectorAll("[data-cover-choice]").forEach((button) => {
    const active = button.dataset.coverChoice === id;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-card-favorite]").forEach((button) => {
    button.setAttribute("aria-pressed", String(favourites.has(button.dataset.cardFavorite)));
    button.textContent = favourites.has(button.dataset.cardFavorite) ? "♥" : "♡";
  });
  const favoriteButton = document.querySelector("[data-favorite]");
  const isFavorite = favourites.has(id);
  favoriteButton.setAttribute("aria-pressed", String(isFavorite));
  favoriteButton.innerHTML = `<span aria-hidden="true">${isFavorite ? "♥" : "♡"}</span> ${isFavorite ? "Saved to favourites" : "Save this cover"}`;
}

function setMood(moodId) {
  const match = moods[moodId];
  document.querySelectorAll("[data-mood]").forEach((button) => {
    const active = button.dataset.mood === moodId;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelector("[data-match-for]").textContent = match.label;
  document.querySelector("[data-match-name]").textContent = match.name;
  document.querySelector("[data-match-description]").textContent = match.description;
  setCover(match.id);
}

function updateBag() {
  const count = bag.length;
  document.querySelectorAll("[data-bag-count]").forEach((node) => node.textContent = count);
  document.querySelector(".bag-button").setAttribute("aria-label", `Open your bag, ${count} ${count === 1 ? "item" : "items"}`);
  document.querySelector("[data-dialog-count]").textContent = `(${count})`;
  document.querySelector("[data-bag-empty]").hidden = count > 0;
  const list = document.querySelector("[data-bag-items]");
  list.replaceChildren(...bag.map((id, index) => {
    const item = products[id];
    const row = document.createElement("li");
    const dot = document.createElement("span");
    dot.className = `bag-item-dot ${item.cover}`;
    dot.setAttribute("aria-hidden", "true");
    const name = document.createElement("span");
    name.textContent = item.name;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${item.name} from bag`);
    remove.addEventListener("click", () => { bag.splice(index, 1); updateBag(); showToast(`${item.name} removed from your sample bag`); });
    row.append(dot, name, remove);
    return row;
  }));
}

document.querySelectorAll("[data-mood]").forEach((button) => button.addEventListener("click", () => setMood(button.dataset.mood)));
document.querySelectorAll("[data-cover-choice]").forEach((button) => button.addEventListener("click", () => setCover(button.dataset.coverChoice)));

document.querySelectorAll("[data-flip]").forEach((button) => button.addEventListener("click", () => {
  const flipped = book.classList.toggle("is-flipped");
  document.querySelectorAll("[data-flip]").forEach((control) => {
    if (control.classList.contains("rotate-hint")) control.innerHTML = flipped ? '<span aria-hidden="true">↻</span> FLIP TO SEE THE FRONT' : '<span aria-hidden="true">↻</span> FLIP TO SEE THE BACK';
    else control.innerHTML = flipped ? 'See the front <span aria-hidden="true">⤾</span>' : 'Turn it around <span aria-hidden="true">⤾</span>';
    control.setAttribute("aria-pressed", String(flipped));
  });
}));

document.querySelector("[data-preview-match]").addEventListener("click", () => document.querySelector("#cover-preview").scrollIntoView({ behavior: "smooth" }));
document.querySelector("[data-favorite]").addEventListener("click", () => {
  const id = document.querySelector("[data-main-cover]").classList.contains("sunshine") ? "sunshine" : document.querySelector("[data-main-cover]").classList.contains("spark") ? "spark" : "bloom";
  if (favourites.has(id)) { favourites.delete(id); showToast(`${products[id].name} removed from your favourites`); }
  else { favourites.add(id); showToast(`${products[id].name} saved to your favourites`); }
  setCover(id);
});

document.querySelectorAll("[data-card-favorite]").forEach((button) => button.addEventListener("click", () => {
  const id = button.dataset.cardFavorite;
  if (favourites.has(id)) { favourites.delete(id); showToast(`${products[id].name} removed from your favourites`); }
  else { favourites.add(id); showToast(`${products[id].name} saved to your favourites`); }
  setCover(id);
}));

document.querySelectorAll("[data-add]").forEach((button) => button.addEventListener("click", () => {
  bag.push(button.dataset.add);
  updateBag();
  showToast(`${products[button.dataset.add].name} added to your sample bag`);
  button.animate([{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 280, easing: "ease-out" });
}));

document.querySelector("[data-open-bag]").addEventListener("click", () => bagDialog.showModal());
document.querySelector("[data-open-bag]").addEventListener("click", updateBag);
bagDialog.addEventListener("click", (event) => { if (event.target === bagDialog) bagDialog.close(); });
const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  const open = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

setMood("quiet");
updateBag();
