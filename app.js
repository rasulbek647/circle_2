const torus = document.querySelector(".torus");
for (let i = 0; i < 100; i++) {
  const el = document.createElement("div");
  el.className = "segment";
  el.style.setProperty("--i", i);
  torus.appendChild(el);
}
