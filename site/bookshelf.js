/* =====================================================================
   BOOKSHELF
   To add a book, copy a line and change it. Fields:
     title, author     – used for the spine and to look up the cover
     color             – spine color          ink – spine text color
     h                 – height (0–1, how tall the book is on the shelf)
     w                 – thickness in pixels   font – "serif" or "sans"
     cover (optional)  – a direct image URL, if you want a specific edition's cover
   Covers are fetched from Open Library (openlibrary.org) when the page loads.
   ===================================================================== */
const BOOKS = [
  { title: "To Kill a Mockingbird", author: "Harper Lee", color: "#d8c7a0", ink: "#3a2a17", h: .86, w: 40, font: "serif" },
  { title: "The Secret History", author: "Donna Tartt", color: "#1d1b1c", ink: "#e9dfc8", h: .95, w: 54, font: "serif" },
  { title: "Norwegian Wood", author: "Haruki Murakami", color: "#9b2226", ink: "#f6ead7", h: .84, w: 38, font: "sans" },
  { title: "Hard-Boiled Wonderland and the End of the World", author: "Haruki Murakami", color: "#4f6f8c", ink: "#f2f0ea", h: .9, w: 58, font: "sans" },
  { title: "The Midnight Library", author: "Matt Haig", color: "#1f2b4d", ink: "#e8c872", h: .9, w: 40, font: "serif" },
  { title: "Bunny", author: "Mona Awad", color: "#f1a7bb", ink: "#3b1d2a", h: .87, w: 42, font: "sans" },
  { title: "Sula", author: "Toni Morrison", color: "#c4622d", ink: "#fbefdc", h: .8, w: 28, font: "serif" },
  { title: "Poor Economics", author: "Abhijit V. Banerjee & Esther Duflo", color: "#f0c330", ink: "#1b1b1b", h: .93, w: 42, font: "sans" },
  { title: "I Who Have Never Known Men", author: "Jacqueline Harpman", color: "#a9b9c2", ink: "#1f2a33", h: .82, w: 30, font: "serif" },
  { title: "Normal People", author: "Sally Rooney", color: "#2f6f5e", ink: "#f3efe4", h: .88, w: 36, font: "sans" },
  { title: "The Guest", author: "Emma Cline", color: "#3a8fb7", ink: "#ffffff", h: .9, w: 36, font: "serif" },
  { title: "The Picture of Dorian Gray", author: "Oscar Wilde", color: "#2a2426", ink: "#d8b766", h: .83, w: 34, font: "serif" },
  { title: "My Policeman", author: "Bethan Roberts", color: "#2c4a6b", ink: "#f1e7d0", h: .86, w: 36, font: "serif" },
  { title: "Something Wicked This Way Comes", author: "Ray Bradbury", color: "#3b2342", ink: "#e9b44c", h: .88, w: 42, font: "serif" },
  { title: "Of Mice and Men", author: "John Steinbeck", color: "#c79a3e", ink: "#2a1d0c", h: .78, w: 24, font: "serif" },
  { title: "White Nights", author: "Fyodor Dostoevsky", color: "#e7e1d1", ink: "#1f1f1f", h: .74, w: 20, font: "serif" },
  { title: "Good Material", author: "Dolly Alderton", color: "#e4572e", ink: "#fff6ee", h: .9, w: 38, font: "sans" },
  { title: "A Psalm for the Wild-Built", author: "Becky Chambers", color: "#7fae6a", ink: "#1e2b18", h: .82, w: 32, font: "sans" },
  { title: "The Vegetarian", author: "Han Kang", color: "#f4efe6", ink: "#b3261e", h: .84, w: 28, font: "serif" },
  { title: "Evenings and Weekends", author: "Oisín McKenna", color: "#f08a24", ink: "#2b1606", h: .9, w: 42, font: "sans" },
  { title: "Madonna in a Fur Coat", author: "Sabahattin Ali", color: "#4a4a55", ink: "#efe6d4", h: .82, w: 30, font: "serif" },
  { title: "East of Eden", author: "John Steinbeck", color: "#556b2f", ink: "#f2ead3", h: .92, w: 58, font: "serif" },
  { title: "Rejection", author: "Tony Tulathimutte", color: "#e8d33a", ink: "#1a1a1a", h: .88, w: 36, font: "sans" },
];

/* ---------- Build the shelf ---------- */
(function () {
  const shelf = document.getElementById("bookshelf");
  const dialog = document.getElementById("book-dialog");
  const coverBox = dialog.querySelector(".dlg-cover");
  const MAX_H = 250; // tallest book in px

  BOOKS.forEach((b, i) => {
    const slot = document.createElement("div");
    slot.className = "slot";
    const btn = document.createElement("button");
    btn.className = `spine ${b.font}`;
    const height = Math.round(MAX_H * b.h);
    btn.style.cssText = `--c:${b.color};--ink:${b.ink};height:${height}px;width:${b.w}px`;
    btn.innerHTML =
      `<span class="band top"></span>` +
      `<span class="s-title"><span>${b.title}</span></span>` +
      `<span class="s-author">${b.author.split(" ").slice(-1)[0].replace("&", "")}</span>` +
      `<span class="band bottom"></span>`;
    btn.setAttribute("aria-label", `${b.title} by ${b.author}`);
    if (i % 9 === 4) slot.classList.add("lean"); // a couple of books leaning, like a real shelf
    btn.addEventListener("click", () => open(b));
    slot.appendChild(btn);
    shelf.appendChild(slot);
    getCover(b); // start loading covers in the background
  });

  /* ---------- Shrink each title until it fits its spine ---------- */
  function fitTitles() {
    shelf.querySelectorAll(".s-title").forEach(box => {
      const txt = box.firstElementChild;
      const spineW = box.parentElement.clientWidth;
      const room = box.clientHeight - 2;
      const fits = () => txt.offsetHeight <= room && txt.scrollHeight <= room + 1 && txt.offsetWidth <= spineW - 8;
      let size = Math.min(15, spineW * 0.42);
      const set = () => (txt.style.fontSize = size + "px");
      // 1) one line, shrinking down to a readable minimum
      set();
      while (!fits() && size > 9.5) { size -= 0.5; set(); }
      if (fits()) return;
      // 2) still too long: wrap onto two lines, like real spines do
      txt.style.cssText += ";white-space:normal;text-align:center;line-height:1.12;max-height:" + room + "px";
      size = Math.min(14, spineW * 0.3); set();
      while (!fits() && size > 7) { size -= 0.5; set(); }
    });
  }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fitTitles);

  /* ---------- Covers from Open Library (cached in the browser) ---------- */
  function cacheGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function cacheSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function getCover(b) {
    if (b._cover) return b._cover;
    if (b.cover) return (b._cover = Promise.resolve(b.cover));
    const key = "cover:" + b.title + "|" + b.author;
    const hit = cacheGet(key);
    if (hit) return (b._cover = Promise.resolve(hit === "none" ? null : hit));
    const author = b.author.split("&")[0].trim();
    const url = "https://openlibrary.org/search.json?fields=cover_i&limit=10" +
      "&title=" + encodeURIComponent(b.title) + "&author=" + encodeURIComponent(author);
    b._cover = fetch(url)
      .then(r => r.json())
      .then(d => {
        const doc = (d.docs || []).find(x => x.cover_i);
        const src = doc ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg` : null;
        cacheSet(key, src || "none");
        if (src) new Image().src = src; // preload
        return src;
      })
      .catch(() => null);
    return b._cover;
  }

  /* ---------- Click a spine → show the cover ---------- */
  function open(b) {
    dialog.querySelector(".dlg-title").textContent = b.title;
    dialog.querySelector(".dlg-author").textContent = b.author;
    coverBox.style.setProperty("--c", b.color);
    coverBox.style.setProperty("--ink", b.ink);
    coverBox.innerHTML = `<div class="fallback"><strong>${b.title}</strong><span>${b.author}</span></div>`;
    coverBox.classList.remove("loaded");
    dialog.showModal();
    getCover(b).then(src => {
      if (!src || dialog.querySelector(".dlg-title").textContent !== b.title) return;
      const img = new Image();
      img.alt = `Cover of ${b.title}`;
      img.onload = () => { coverBox.innerHTML = ""; coverBox.appendChild(img); coverBox.classList.add("loaded"); };
      img.src = src;
    });
  }

  dialog.addEventListener("click", e => { if (e.target === dialog || e.target.closest(".dlg-close")) dialog.close(); });
})();
