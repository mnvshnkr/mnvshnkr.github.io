"use strict";

/* ============================================================
   Page 1 — high-protein meal & snack ideas by time of day
   ============================================================ */

const MEALS = {
  morning: {
    label: "Morning fuel",
    greeting: "Good morning — start the day with protein.",
    meals: [
      { emoji: "🍳", name: "3-egg veggie omelette", desc: "Eggs, spinach, peppers + a slice of wholegrain toast", protein: 21 },
      { emoji: "🥣", name: "Greek yogurt power bowl", desc: "200g Greek yogurt, berries, chia seeds, honey drizzle", protein: 22 },
      { emoji: "🥤", name: "Protein smoothie", desc: "Whey scoop, banana, peanut butter, oat milk", protein: 30 },
      { emoji: "🧇", name: "Protein pancakes", desc: "Oats, egg whites, whey scoop — top with berries", protein: 28 },
      { emoji: "🍞", name: "Cottage cheese toast", desc: "Cottage cheese on sourdough, tomato, everything seasoning", protein: 18 },
    ],
    snacks: [
      { emoji: "🥚", name: "2 hard-boiled eggs", desc: "Prep a batch on Sunday — grab and go", protein: 12 },
      { emoji: "🥜", name: "Handful of almonds + string cheese", desc: "Crunchy, salty, zero prep", protein: 13 },
    ],
  },
  midday: {
    label: "Midday meals",
    greeting: "Lunchtime — keep it lean and filling.",
    meals: [
      { emoji: "🍗", name: "Grilled chicken bowl", desc: "150g chicken breast, rice, broccoli, sriracha mayo", protein: 42 },
      { emoji: "🌯", name: "Turkey & hummus wrap", desc: "Sliced turkey, hummus, spinach, wholewheat wrap", protein: 32 },
      { emoji: "🐟", name: "Tuna salad plate", desc: "Tin of tuna, mixed greens, olive oil, chickpeas", protein: 35 },
      { emoji: "🍜", name: "Chicken soba noodles", desc: "Soba, shredded chicken, edamame, sesame dressing", protein: 38 },
      { emoji: "🥗", name: "Paneer tikka salad", desc: "Grilled paneer, cucumber, onion, mint chutney", protein: 28 },
    ],
    snacks: [
      { emoji: "🫘", name: "Roasted chickpeas", desc: "Crunchy, spiced, easy to carry", protein: 10 },
      { emoji: "🧀", name: "Cottage cheese cup + crackers", desc: "Quick desk snack", protein: 14 },
    ],
  },
  afternoon: {
    label: "Afternoon snacks",
    greeting: "Beat the slump with a protein hit.",
    meals: [
      { emoji: "🥪", name: "Chicken salad sandwich", desc: "Shredded chicken, Greek yogurt mayo, wholegrain bread", protein: 30 },
      { emoji: "🍚", name: "Egg fried rice (light)", desc: "2 eggs, leftover rice, peas, soy sauce", protein: 18 },
    ],
    snacks: [
      { emoji: "🥤", name: "Protein shake", desc: "Whey + water or milk — 60 seconds, done", protein: 25 },
      { emoji: "🍫", name: "Protein bar", desc: "Pick one with 20g+ protein, <10g sugar", protein: 20 },
      { emoji: "🥛", name: "Greek yogurt + granola", desc: "Single-serve cup, sprinkle of granola", protein: 17 },
      { emoji: "🫓", name: "Rice cakes + peanut butter", desc: "2 rice cakes, 1 tbsp PB each", protein: 9 },
      { emoji: "🦐", name: "Edamame bowl", desc: "Steamed, sea salt — eat it like popcorn", protein: 17 },
    ],
  },
  evening: {
    label: "Evening meals",
    greeting: "Dinner time — finish strong on protein.",
    meals: [
      { emoji: "🥩", name: "Steak & sweet potato", desc: "180g sirloin, roasted sweet potato, asparagus", protein: 48 },
      { emoji: "🍛", name: "Dal + paneer combo", desc: "Tadka dal, 100g paneer, small roti", protein: 32 },
      { emoji: "🐠", name: "Baked salmon", desc: "Salmon fillet, quinoa, roasted greens", protein: 40 },
      { emoji: "🌮", name: "Lean beef tacos", desc: "5% mince, corn tortillas, salsa, Greek yogurt", protein: 36 },
      { emoji: "🍝", name: "Chicken pesto pasta", desc: "Protein pasta, chicken breast, light pesto", protein: 45 },
      { emoji: "🍲", name: "Tofu stir-fry", desc: "Extra-firm tofu, mixed veg, garlic-ginger sauce", protein: 26 },
    ],
    snacks: [
      { emoji: "🍤", name: "Garlic prawns", desc: "Pan-fried in 5 minutes, squeeze of lemon", protein: 20 },
    ],
  },
  late: {
    label: "Late night",
    greeting: "Late night — slow-digesting protein is your friend.",
    meals: [
      { emoji: "🥣", name: "Casein pudding", desc: "Casein scoop + a little milk, stir to pudding texture", protein: 24 },
    ],
    snacks: [
      { emoji: "🧀", name: "Cottage cheese bowl", desc: "Slow-release casein — great before bed", protein: 20 },
      { emoji: "🥛", name: "Glass of milk + handful of walnuts", desc: "Simple and sleep-friendly", protein: 12 },
      { emoji: "🥚", name: "Boiled egg + cucumber", desc: "Light, won't sit heavy", protein: 6 },
      { emoji: "🍦", name: "Greek yogurt 'nice cream'", desc: "Frozen Greek yogurt + berries, 10 min in freezer", protein: 18 },
    ],
  },
};

function currentSlot() {
  const h = new Date().getHours();
  if (h >= 5 && h < 11) return "morning";
  if (h >= 11 && h < 14) return "midday";
  if (h >= 14 && h < 17) return "afternoon";
  if (h >= 17 && h < 21) return "evening";
  return "late";
}

function mealCard(m) {
  return `
    <div class="meal-card">
      <span class="meal-emoji">${m.emoji}</span>
      <div class="meal-info">
        <h3>${m.name}</h3>
        <p>${m.desc}</p>
      </div>
      <div class="meal-protein"><span class="g">${m.protein}g</span><span class="lbl">protein</span></div>
    </div>`;
}

function renderMeals(slot) {
  const data = MEALS[slot];
  document.getElementById("time-banner").textContent = data.greeting;

  let html = "";
  if (data.meals.length) {
    html += `<div class="section-label">Meals</div>` + data.meals.map(mealCard).join("");
  }
  if (data.snacks.length) {
    html += `<div class="section-label">Snacks</div>` + data.snacks.map(mealCard).join("");
  }
  document.getElementById("meal-list").innerHTML = html;

  document.querySelectorAll("#slot-picker button").forEach((b) => {
    b.classList.toggle("active", b.dataset.slot === slot);
  });
}

document.getElementById("slot-picker").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-slot]");
  if (btn) renderMeals(btn.dataset.slot);
});

renderMeals(currentSlot());

/* ============================================================
   Tabs
   ============================================================ */

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.page).classList.add("active");
  });
});

/* ============================================================
   Settings — API key stored in localStorage on this device only
   ============================================================ */

const KEY_STORAGE = "proteinpal_api_key";
const sheet = document.getElementById("settings-sheet");
const keyInput = document.getElementById("api-key-input");

document.getElementById("settings-btn").addEventListener("click", () => {
  keyInput.value = localStorage.getItem(KEY_STORAGE) || "";
  sheet.hidden = false;
});
document.getElementById("close-settings-btn").addEventListener("click", () => (sheet.hidden = true));
document.getElementById("save-key-btn").addEventListener("click", () => {
  localStorage.setItem(KEY_STORAGE, keyInput.value.trim());
  sheet.hidden = true;
});
sheet.addEventListener("click", (e) => {
  if (e.target === sheet) sheet.hidden = true;
});

/* ============================================================
   Page 2 — photo analysis via Claude vision
   ============================================================ */

const NUTRITION_SCHEMA = {
  type: "object",
  properties: {
    meal_name: { type: "string", description: "Short name for this meal, e.g. 'Chicken burrito bowl'" },
    items: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          portion: { type: "string", description: "Estimated portion, e.g. '150g' or '1 cup'" },
          calories: { type: "integer" },
          protein_g: { type: "number" },
          carbs_g: { type: "number" },
          fat_g: { type: "number" },
        },
        required: ["name", "portion", "calories", "protein_g", "carbs_g", "fat_g"],
        additionalProperties: false,
      },
    },
    total_calories: { type: "integer" },
    total_protein_g: { type: "number" },
    total_carbs_g: { type: "number" },
    total_fat_g: { type: "number" },
    confidence: { type: "string", enum: ["low", "medium", "high"] },
    notes: { type: "string", description: "Brief caveats about the estimate, or empty string" },
  },
  required: [
    "meal_name", "items", "total_calories", "total_protein_g",
    "total_carbs_g", "total_fat_g", "confidence", "notes",
  ],
  additionalProperties: false,
};

const els = {
  input: document.getElementById("photo-input"),
  start: document.getElementById("snap-start"),
  preview: document.getElementById("snap-preview"),
  previewImg: document.getElementById("preview-img"),
  note: document.getElementById("photo-note"),
  loading: document.getElementById("snap-loading"),
  result: document.getElementById("snap-result"),
  error: document.getElementById("snap-error"),
  errorMsg: document.getElementById("error-msg"),
};

let currentImageB64 = null;
let currentResult = null;

function showSnapState(state) {
  els.start.hidden = state !== "start";
  els.preview.hidden = state !== "preview";
  els.loading.hidden = state !== "loading";
  els.result.hidden = state !== "result";
  els.error.hidden = state !== "error";
}

// Downscale + JPEG-compress so uploads are fast and token-cheap
async function fileToCompressedB64(file, maxDim = 1280, quality = 0.82) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d").drawImage(bitmap, 0, 0, w, h);
  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  return dataUrl.split(",")[1];
}

els.input.addEventListener("change", async () => {
  const file = els.input.files[0];
  if (!file) return;
  try {
    currentImageB64 = await fileToCompressedB64(file);
    els.previewImg.src = "data:image/jpeg;base64," + currentImageB64;
    els.note.value = "";
    showSnapState("preview");
  } catch (err) {
    els.errorMsg.textContent = "Couldn't read that photo. Try again.";
    showSnapState("error");
  }
  els.input.value = "";
});

document.getElementById("retake-btn").addEventListener("click", () => {
  showSnapState("start");
  els.input.click();
});

document.getElementById("new-photo-btn").addEventListener("click", () => showSnapState("start"));
document.getElementById("error-retry-btn").addEventListener("click", () => showSnapState("start"));

document.getElementById("analyze-btn").addEventListener("click", analyzePhoto);

async function analyzePhoto() {
  const apiKey = localStorage.getItem(KEY_STORAGE);
  if (!apiKey) {
    keyInput.value = "";
    sheet.hidden = false;
    return;
  }

  showSnapState("loading");

  const userNote = els.note.value.trim();
  const prompt =
    "Analyze this photo of food. Identify each food item, estimate portion sizes from visual cues " +
    "(plate size, utensils, packaging), and estimate calories and macronutrients (protein, carbs, fat) " +
    "for each item and in total. Be realistic about portions — when unsure, estimate the middle of the " +
    "plausible range. " +
    (userNote ? `The user adds: "${userNote}". Use this to improve accuracy. ` : "") +
    "Set confidence based on how clearly you can identify items and portions, and use notes for any " +
    "important caveats (hidden oils, sauces, ambiguous portions).";

  try {
    const resp = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-opus-4-8",
        max_tokens: 4096,
        thinking: { type: "adaptive" },
        output_config: {
          format: { type: "json_schema", schema: NUTRITION_SCHEMA },
        },
        messages: [
          {
            role: "user",
            content: [
              {
                type: "image",
                source: { type: "base64", media_type: "image/jpeg", data: currentImageB64 },
              },
              { type: "text", text: prompt },
            ],
          },
        ],
      }),
    });

    if (!resp.ok) {
      const body = await resp.json().catch(() => null);
      const apiMsg = body?.error?.message || `HTTP ${resp.status}`;
      if (resp.status === 401) {
        throw new Error("Your API key was rejected. Check it in Settings (⚙︎).");
      }
      if (resp.status === 429) {
        throw new Error("Rate limited — wait a minute and try again.");
      }
      throw new Error("Analysis failed: " + apiMsg);
    }

    const data = await resp.json();
    const textBlock = data.content.find((b) => b.type === "text");
    if (!textBlock) throw new Error("No analysis returned. Try again.");

    currentResult = JSON.parse(textBlock.text);
    renderResult(currentResult);
    showSnapState("result");
  } catch (err) {
    els.errorMsg.textContent =
      err instanceof TypeError
        ? "Network error — check your connection and try again."
        : err.message;
    showSnapState("error");
  }
}

function renderResult(r) {
  document.getElementById("result-name").textContent = r.meal_name;
  document.getElementById("r-cal").textContent = r.total_calories;
  document.getElementById("r-pro").textContent = Math.round(r.total_protein_g) + "g";
  document.getElementById("r-carb").textContent = Math.round(r.total_carbs_g) + "g";
  document.getElementById("r-fat").textContent = Math.round(r.total_fat_g) + "g";

  document.getElementById("result-items").innerHTML = r.items
    .map(
      (it) => `
      <div class="result-item">
        <div>
          <div class="item-name">${escapeHtml(it.name)}</div>
          <div class="item-portion">${escapeHtml(it.portion)}</div>
        </div>
        <div class="item-macros">${it.calories} cal · ${Math.round(it.protein_g)}p / ${Math.round(it.carbs_g)}c / ${Math.round(it.fat_g)}f</div>
      </div>`
    )
    .join("");

  document.getElementById("result-notes").textContent = r.notes || "";
  document.getElementById("result-confidence").textContent = "Estimate confidence: " + r.confidence;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ============================================================
   Today's log (localStorage)
   ============================================================ */

const LOG_STORAGE = "proteinpal_log";

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadLog() {
  const raw = JSON.parse(localStorage.getItem(LOG_STORAGE) || "{}");
  return raw[todayKey()] || [];
}

function saveLog(entries) {
  localStorage.setItem(LOG_STORAGE, JSON.stringify({ [todayKey()]: entries }));
}

document.getElementById("log-btn").addEventListener("click", () => {
  if (!currentResult) return;
  const entries = loadLog();
  entries.push({
    name: currentResult.meal_name,
    calories: currentResult.total_calories,
    protein: Math.round(currentResult.total_protein_g),
    carbs: Math.round(currentResult.total_carbs_g),
    fat: Math.round(currentResult.total_fat_g),
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  });
  saveLog(entries);
  renderTodayLog();
  showSnapState("start");
});

function renderTodayLog() {
  const entries = loadLog();
  const totals = entries.reduce(
    (a, e) => ({ cal: a.cal + e.calories, pro: a.pro + e.protein, carb: a.carb + e.carbs, fat: a.fat + e.fat }),
    { cal: 0, pro: 0, carb: 0, fat: 0 }
  );

  document.getElementById("today-totals").innerHTML = entries.length
    ? `${totals.cal} cal · <b>${totals.pro}g protein</b> · ${totals.carb}g carbs · ${totals.fat}g fat`
    : "Nothing logged yet today.";

  document.getElementById("today-entries").innerHTML = entries
    .map(
      (e, i) => `
      <li>
        <span>${escapeHtml(e.name)} <small style="color:var(--text-dim)">${e.time}</small></span>
        <span class="entry-macros">${e.calories} cal · ${e.protein}g P
          <button class="entry-del" data-i="${i}" aria-label="Delete">✕</button>
        </span>
      </li>`
    )
    .join("");
}

document.getElementById("today-entries").addEventListener("click", (e) => {
  const btn = e.target.closest(".entry-del");
  if (!btn) return;
  const entries = loadLog();
  entries.splice(Number(btn.dataset.i), 1);
  saveLog(entries);
  renderTodayLog();
});

renderTodayLog();

/* ============================================================
   Service worker (installability + offline meal ideas)
   ============================================================ */

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
