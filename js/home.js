(() => {
  "use strict";
  const notice = document.getElementById("homeNotice");
  const albumLink = document.querySelector(".album-card");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer;
  let opening = false;
  function show(message) {
    clearTimeout(timer); notice.textContent = message; notice.classList.add("show");
    timer = setTimeout(() => notice.classList.remove("show"), 2200);
  }
  function openAlbum(event) {
    if (!albumLink || opening || reduceMotion) return;
    event.preventDefault(); opening = true;
    const book = albumLink.querySelector(".album-book");
    const cover = book.querySelector("img");
    const rect = book.getBoundingClientRect();
    const tx = innerWidth / 2 - (rect.left + rect.width / 2);
    const ty = innerHeight / 2 - (rect.top + rect.height / 2);
    const zoom = Math.min((innerWidth * .68) / rect.width, (innerHeight * .78) / rect.height);
    const scene = document.createElement("div");
    scene.className = "album-transition";
    scene.style.cssText = `left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px;--open-x:${tx}px;--open-y:${ty}px;--open-zoom:${zoom}`;
    scene.innerHTML = `<div class="transition-pages"><i></i><i></i><i></i><span>ÁLBUM DA COPA 2026</span></div><div class="transition-cover"><img src="${cover.src}" alt=""></div>`;
    const veil = document.createElement("div"); veil.className = "album-transition-veil";
    document.body.append(veil, scene); document.body.classList.add("opening-album");
    requestAnimationFrame(() => requestAnimationFrame(() => scene.classList.add("open")));
    sessionStorage.setItem("albumDynamicEntering", "1");
    setTimeout(() => location.href = albumLink.href, 1180);
  }
  albumLink?.addEventListener("click", openAlbum);
  document.querySelectorAll(".side-card").forEach(card => card.addEventListener("click", () => show(`${card.getAttribute("aria-label")} estará disponível em breve na Home.`)));
  const video = document.querySelector(".home-video");
  document.addEventListener("visibilitychange", () => { if (!video) return; document.hidden ? video.pause() : video.play().catch(() => {}); });
  if ("serviceWorker" in navigator && location.protocol !== "file:") addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
})();
