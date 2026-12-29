import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// YOUR PUBLISHED GOOGLE SHEET CSV LINK:
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQHxyXDUFLk4LfzmVZv2XL50y-3LRvwlStcftwgckOQfgzerw4zvANySPHt3FmczNyNdTxALIMr6x5q/pub?output=csv";

const categories = ["Trace", "Dot", "Color", "Stitch", "Bonus Pages"];
const colors = { Trace: "#2a8a3c", Dot: "#1b6bb5", Color: "#6b2fa0", Stitch: "#b0642c", "Bonus Pages": "#d0568a" };
const taglines = { Trace: "to unwind", Dot: "to discover", Color: "to calm", Stitch: "to soothe", "Bonus Pages": "downloadable" };

const rawCatalogData = [
  // TRACE
  ["Trace", "A Little Me Time", "Trace-by-Line", "Full Size", "Standard", ""],
  ["Trace", "Beautiful Horizons", "Trace-by-Line", "Full Size", "Standard", ""],
  ["Trace", "Brunch in Bloom", "Trace-by-Line", "Full Size", "Standard", ""],
  ["Trace", "Desert Dreams", "Trace-by-Groove", "Full Size", "Standard", ""],
  ["Trace", "Fall Harvest", "Trace-by-Line", "Full Size", "Standard", "Seasonal"],
  ["Trace", "Gingerbread Delight", "Trace-by-Line", "Full Size", "Standard", "Seasonal"],
  ["Trace", "Jungle Oasis", "Trace-by-Groove", "Full Size", "Standard", ""],
  ["Trace", "Life with Pets", "Trace-by-Line", "Full Size", "Standard", ""],
  ["Trace", "Once Upon a Bookshelf", "Trace-by-Line", "Full Size", "Standard", ""],
  ["Trace", "Pack Your Bags", "Trace-by-Letter", "Full Size", "Standard", ""],
  ["Trace", "Peaceful Pause", "Trace Within", "Full Size", "Standard", ""],
  ["Trace", "Radiant Botanicals", "Trace-by-Line", "Full Size", "Metallic", ""],
  ["Trace", "Style Your Space", "Trace-to-Doodle", "Full Size", "Standard", ""],
  ["Trace", "Tied with a Bow", "Trace-by-Line", "Full Size", "Standard", ""],
  ["Trace", "Tropical Paradise", "Trace-by-Line", "Full Size", "Standard", ""],
  ["Trace", "Wild Style", "Trace-to-Doodle", "Full Size", "Standard", ""],
  ["Trace", "Woodland Whimsy", "Trace-by-Line", "Full Size", "Standard", ""],

  // DOT
  ["Dot", "Americana", "Dot-by-Letter", "Full Size", "Standard", "Limited Edition"],
  ["Dot", "Birdsong in Bloom", "Dot-by-Letter", "Full Size", "Metallic", ""],
  ["Dot", "Botanicals", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Cabin Getaway", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Café Comforts", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Coastal Calm", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Corner Café", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Cottage Garden", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Cozy Comforts", "Dot-by-Letter", "Mini Express", "Standard", ""],
  ["Dot", "Cozy Companions", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Cozy Cottage", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Day at the Beach", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Deck the Halls", "Dot-by-Letter", "Mini", "Metallic", "Seasonal"],
  ["Dot", "Enchanted Forest", "Pogo-Dot", "Full Size", "Color-Changing", ""],
  ["Dot", "Enchanted Magic", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Everyday Inspiration", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Frosted Village", "Dot-by-Letter", "Mini", "Standard", "Seasonal"],
  ["Dot", "Furry Friends", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Groovy Vibes", "Pogo-Dot", "Full Size", "Color-Changing", ""],
  ["Dot", "Holiday Helpers", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Hometown Charm", "Dot-by-Letter", "Mini Express", "Standard", ""],
  ["Dot", "In Full Bloom", "Dot-by-Letter", "Mini Express", "Standard", ""],
  ["Dot", "Into the Deep", "Dot-by-Letter", "Full Size", "Metallic", ""],
  ["Dot", "Into the Galaxy", "Dot-by-Letter", "Full Size", "Metallic", ""],
  ["Dot", "Into the Wild", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Landscapes", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],
  ["Dot", "Lovestruck", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Majestic Earth", "Dot-by-Letter", "Full Size", "Metallic", ""],
  ["Dot", "Mediterranean", "Stamp-by-Shape", "Full Size", "Standard", ""],
  ["Dot", "Merry Moments", "Dot-by-Letter", "Mini Express", "Standard", "Seasonal"],
  ["Dot", "Mindful Mandalas", "Dot-by-Letter", "Jumbo", "Standard", "Premium"],
  ["Dot", "Moonlit Garden", "Dot-by-Letter", "Full Size", "Metallic", ""],
  ["Dot", "Museum Masterpieces", "Dot-by-Letter", "Jumbo", "Standard", "Premium"],
  ["Dot", "Natural Flow", "Dot-Pop", "Full Size", "Standard", ""],
  ["Dot", "Nature", "Pogo-Dot", "Full Size", "Color-Changing", ""],
  ["Dot", "Nature Walk", "Dot-by-Letter", "Mini Express", "Standard", ""],
  ["Dot", "Nature's Wonders", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Paws & Purrs", "Dot-by-Letter", "Mini Express", "Standard", ""],
  ["Dot", "Plant Paradise", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Pocket Positivity", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Postcard Places", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Pretty Petals", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Pumpkins & Pastures", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],
  ["Dot", "Secret Garden", "Stamp-by-Shape", "Full Size", "Standard", ""],
  ["Dot", "Small Town Serenity", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Dot", "Snow Day", "Dot-by-Letter", "Mini Express", "Standard", "Seasonal"],
  ["Dot", "Snowed In", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],
  ["Dot", "Snowflake Serenity", "Dot-by-Letter", "Mini", "Standard", "Seasonal"],
  ["Dot", "Sparkle & Shine", "Dot-by-Letter", "Full Size", "Metallic", ""],
  ["Dot", "Spooky Season", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],
  ["Dot", "Strolling Through Fall", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],
  ["Dot", "Sunny Days", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Sweater Weather", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Sweetened with Love", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],
  ["Dot", "The Great Outdoors", "Dot-by-Letter", "Jumbo", "Standard", "Premium"],
  ["Dot", "The North Pole", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],
  ["Dot", "Wags & Whiskers", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Dot", "Winter's Glow", "Dot-by-Letter", "Full Size", "Metallic", "Seasonal"],
  ["Dot", "Winter Wonderland", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],

  // COLOR
  ["Color", "Animals", "Color-to-Reveal", "Full Size", "Standard", ""],
  ["Color", "Citrus Coastline", "Color-to-Reveal", "Full Size", "Scented", ""],
  ["Color", "Fall is in the Air", "Color-to-Reveal", "Full Size", "Scented", "Seasonal"],
  ["Color", "Foliage & Flowers", "Illuminate & Create (UV Art)", "Full Size", "Standard", ""],
  ["Color", "Foodie Fun", "Color-to-Reveal", "Full Size", "Standard", ""],
  ["Color", "Fragrant Blooms", "Color-to-Reveal", "Full Size", "Scented", ""],
  ["Color", "Frightful Fun", "Illuminate & Create (UV Art)", "Full Size", "Standard", "Seasonal"],
  ["Color", "Home for the Holidays", "Color-to-Reveal", "Full Size", "Scented", "Seasonal"],
  ["Color", "Snowy Village", "Color-to-Reveal", "Full Size", "Scented", "Seasonal"],
  ["Color", "Wildlife", "Illuminate & Create (UV Art)", "Full Size", "Standard", ""],
  ["Color", "Winter Cheer", "Illuminate & Create (UV Art)", "Full Size", "Standard", "Seasonal"],

  // STITCH
  ["Stitch", "Bloom by Bloom", "Cross-Stitch-by-Number", "Mini Express", "Standard", ""],
  ["Stitch", "Farmstand Favorites", "Stitch-by-Needlepoint", "Full Size", "Standard", ""],
  ["Stitch", "Flutter & Flight", "Stitch-by-Line", "Full Size", "Standard", ""],
  ["Stitch", "Garden Friends", "Cross-Stitch-by-Number", "Mini Express", "Standard", ""],
  ["Stitch", "Heart & Home", "Cross-Stitch-by-Number", "Mini Express", "Standard", ""],
  ["Stitch", "Home Sweet Home", "Stitch-by-Line", "Full Size", "Standard", ""],
  ["Stitch", "Homegrown Garden", "Cross-Stitch-by-Number", "Full Size", "Standard", ""],
  ["Stitch", "Sincerely Yours", "Cross-Stitch-by-Number", "Full Size", "Standard", ""],
  ["Stitch", "Songbird Symphony", "Cross-Stitch-by-Number", "Mini", "Standard", ""],
  ["Stitch", "Spring Splendor", "Cross-Stitch-by-Number", "Mini", "Standard", ""],
  ["Stitch", "The Bloom Collection", "Cross-Stitch-by-Number", "Mini", "Standard", ""],
  ["Stitch", "The Cozy Life", "Cross-Stitch-by-Number", "Mini Express", "Standard", ""],
  ["Stitch", "Tranquil Waters", "Cross-Stitch-by-Number", "Full Size", "Standard", ""],

  // BONUS PAGES
  ["Bonus Pages", "Back to School", "Dot-by-Letter", "Full Size", "Any", "Exclusive"],
  ["Bonus Pages", "Black Friday", "Dot-by-Letter", "Full Size", "Any", "Exclusive"],
  ["Bonus Pages", "Botanicals", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Bonus Pages", "Brunch in Bloom", "Trace-by-Line", "Full Size", "Standard", ""],
  ["Bonus Pages", "Café Comforts", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Coastal Calm", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Cottage Garden", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Deck the Halls", "Dot-by-Letter", "Mini", "Metallic", "Seasonal"],
  ["Bonus Pages", "Enchanted Magic", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Fall Harvest", "Trace-by-Line", "Full Size", "Standard", "Seasonal"],
  ["Bonus Pages", "Father’s Day", "Dot-by-Letter", "Full Size", "Any", "Exclusive"],
  ["Bonus Pages", "First Day of Fall", "Dot-by-Letter", "Full Size", "Any", "Exclusive"],
  ["Bonus Pages", "Frosted Village", "Dot-by-Letter", "Mini", "Standard", "Seasonal"],
  ["Bonus Pages", "Furry Friends", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Gingerbread Delight", "Trace-by-Line", "Full Size", "Standard", "Seasonal"],
  ["Bonus Pages", "Holiday Gift Tags", "Dot-by-Letter", "Mini Express", "Any", "Exclusive"],
  ["Bonus Pages", "Holiday Helpers", "Dot-by-Letter", "Full Size", "Standard", ""],
  ["Bonus Pages", "Into the Deep", "Dot-by-Letter", "Full Size", "Metallic", ""],
  ["Bonus Pages", "Into the Galaxy", "Dot-by-Letter", "Full Size", "Metallic", ""],
  ["Bonus Pages", "Into the Wild", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Landscapes", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],
  ["Bonus Pages", "Majestic Earth", "Dot-by-Letter", "Full Size", "Metallic", ""],
  ["Bonus Pages", "Moonlit Garden", "Dot-by-Letter", "Full Size", "Metallic", ""],
  ["Bonus Pages", "Nature's Wonders", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Plant Paradise", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Pocket Positivity", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Postcard Places", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Pretty Petals", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Small Town Serenity", "Dot-by-Letter", "Mini", "Standard", ""],
  ["Bonus Pages", "Snowed In", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],
  ["Bonus Pages", "Snowflake Serenity", "Dot-by-Letter", "Mini", "Standard", "Seasonal"],
  ["Bonus Pages", "Stitch-by-Line Sample", "Stitch-by-Line", "Full Size", "Any", "Exclusive"],
  ["Bonus Pages", "Stitch-by-Line Test Stitches", "Stitch-by-Line", "Full Size", "Any", "Exclusive"],
  ["Bonus Pages", "Style Your Space", "Trace-to-Doodle", "Full Size", "Standard", ""],
  ["Bonus Pages", "Summer Vacation", "Dot-by-Letter", "Full Size", "Any", "Exclusive"],
  ["Bonus Pages", "The North Pole", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],
  ["Bonus Pages", "Tropical Paradise", "Trace-by-Line", "Full Size", "Standard", ""],
  ["Bonus Pages", "Winter Wonderland", "Dot-by-Letter", "Full Size", "Standard", "Seasonal"],
  ["Bonus Pages", "Winter's Glow", "Dot-by-Letter", "Full Size", "Metallic", "Seasonal"],
  ["Bonus Pages", "Woodland Whimsy", "Trace-by-Line", "Full Size", "Standard", ""]
];

const makeId = (category, name) => `${category}::${name.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

const defaultSeedItems = rawCatalogData.map(([category, name, style, format, ink_type, edition]) => ({
  item_id: makeId(category, name),
  name,
  category,
  style,
  format,
  ink_type,
  edition,
  completed: false,
  is_custom: false
}));

let imageMap = new Map();

function parseCsvLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i + 1] === '"') {
      current += '"';
      i++;
    } else if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

async function fetchMasterCatalog() {
  const combinedMap = new Map(defaultSeedItems.map(item => [item.item_id, item]));
  if (!SHEET_CSV_URL || SHEET_CSV_URL.includes("PASTE_YOUR_GOOGLE_SHEET")) {
    return [...combinedMap.values()];
  }
  try {
    const response = await fetch(SHEET_CSV_URL, { cache: "no-store" });
    if (!response.ok) return [...combinedMap.values()];
    const text = await response.text();
    const lines = text.split(/\r?\n/).filter(line => line.trim() !== "");
    for (let i = 1; i < lines.length; i++) {
      const [rawCat, rawName, rawType, rawSize, rawInk, rawEdition, rawImg] = parseCsvLine(lines[i]);
      const matchedCat = categories.find(c => c.toLowerCase() === (rawCat || "").toLowerCase());
      if (!matchedCat || !rawName) continue;
      const id = makeId(matchedCat, rawName);
      if (rawImg) imageMap.set(id, rawImg);

      const existing = combinedMap.get(id);
      combinedMap.set(id, {
        item_id: id,
        name: rawName,
        category: matchedCat,
        style: rawType || existing?.style || "",
        format: rawSize || existing?.format || "",
        ink_type: rawInk || existing?.ink_type || "",
        edition: rawEdition || existing?.edition || "",
        completed: false,
        is_custom: false
      });
    }
  } catch (err) {
    console.warn("Using built-in catalog fallback:", err);
  }
  return [...combinedMap.values()];
}

const config = window.CHECKLIST_CONFIG || {};
const configured = config.supabaseUrl && config.supabaseAnonKey &&
  !config.supabaseUrl.includes("YOUR_PROJECT_ID") && !config.supabaseAnonKey.includes("YOUR_SUPABASE");
const client = configured ? createClient(config.supabaseUrl, config.supabaseAnonKey) : null;

const $ = id => document.getElementById(id);
let user = null;
let records = [];
let currentCategory = "Trace";
let activeTagFilter = "All";
let busy = false;

// Automatically injects the "Continue without email" button and Filter Bar without editing index.html
function injectDynamicControls() {
  const loginForm = $("login-form");
  if (loginForm && !$("guest-login-btn")) {
    const guestBtn = document.createElement("button");
    guestBtn.type = "button";
    guestBtn.id = "guest-login-btn";
    guestBtn.className = "guest-btn";
    guestBtn.textContent = "Continue without email (Instant Access)";
    guestBtn.addEventListener("click", async () => {
      if (!client) return;
      message("Opening your checklist…");
      const { error } = await client.auth.signInAnonymously();
      if (error) {
        message(`Couldn't start instant session: ${error.message}`, true);
      }
    });
    loginForm.insertAdjacentElement("afterend", guestBtn);
  }

  const searchInput = $("search");
  if (searchInput && !$("filter-bar")) {
    const filterBar = document.createElement("div");
    filterBar.id = "filter-bar";
    filterBar.className = "filter-bar";
    const parentBox = searchInput.closest(".toolbar, .controls, label") || searchInput.parentElement;
    parentBox.insertAdjacentElement("afterend", filterBar);
  }
}

function message(text, isError = false) {
  $("auth-message").textContent = text;
  $("auth-message").classList.toggle("error", isError);
}

function setSaveStatus(text, isError = false) {
  $("save-status").textContent = text;
  $("save-status").classList.toggle("error", isError);
}

function setSignedIn(nextUser) {
  user = nextUser;
  $("signed-out").hidden = !!user;
  $("signed-in").hidden = !user;
  $("checklist").hidden = !user;
  if (user) {
    $("user-email").textContent = user.is_anonymous ? "Guest (saved on this device)" : (user.email || "your account");
  }
}

async function loadChecklist() {
  if (!client || !user || busy) return;
  busy = true;
  setSaveStatus("Loading your checklist…");
  try {
    const masterItems = await fetchMasterCatalog();
    const masterById = new Map(masterItems.map(m => [m.item_id, m]));
    const { data, error } = await client.from("checklist_items").select("*").order("name");
    if (error) throw error;

    const existingIds = new Set(data.map(row => row.item_id));
    const missingItems = masterItems.filter(item => !existingIds.has(item.item_id));

    if (missingItems.length > 0) {
      const { error: seedError } = await client.from("checklist_items").upsert(
        missingItems.map(item => ({ ...item, user_id: user.id })),
        { onConflict: "user_id,item_id", ignoreDuplicates: true }
      );
      if (seedError) throw seedError;
      const { data: refreshed, error: readError } = await client.from("checklist_items").select("*").order("name");
      if (readError) throw readError;
      records = refreshed;
    } else {
      records = data;
    }

    records = records.map(r => {
      const master = masterById.get(r.item_id);
      return master ? {
        ...r,
        style: r.style || master.style,
        format: r.format || master.format,
        ink_type: r.ink_type || master.ink_type,
        edition: r.edition || master.edition
      } : r;
    });

    setSaveStatus("Your checklist syncs automatically.");
    render();
  } catch (error) {
    setSaveStatus(`Couldn't load your checklist: ${error.message}`, true);
  } finally {
    busy = false;
  }
}

function renderTabs() {
  const tabs = $("tabs");
  tabs.replaceChildren();
  for (const category of categories) {
    const group = records.filter(record => record.category === category);
    const done = group.filter(record => record.completed).length;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tab";
    button.style.setProperty("--tab-color", colors[category]);
    button.setAttribute("aria-selected", String(category === currentCategory));
    const title = document.createElement("strong");
    title.textContent = category;
    const count = document.createElement("span");
    count.textContent = `${done} of ${group.length} done`;
    button.append(title, count);
    button.addEventListener("click", () => {
      currentCategory = category;
      activeTagFilter = "All";
      $("search").value = "";
      render();
    });
    tabs.append(button);
  }
}

function getRecordTags(record) {
  return [record.style, record.format, record.ink_type, record.edition]
    .filter(val => val && val !== "Standard" && val !== "Any");
}

function renderFilterPills(group) {
  const filterBar = $("filter-bar");
  if (!filterBar) return;
  filterBar.replaceChildren();

  const tagSet = new Set();
  group.forEach(record => getRecordTags(record).forEach(t => tagSet.add(t)));
  const pills = ["All", ...tagSet];

  for (const tag of pills) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill${activeTagFilter === tag ? " is-active" : ""}`;
    btn.style.setProperty("--tab-color", colors[currentCategory]);
    btn.textContent = tag;
    btn.addEventListener("click", () => {
      activeTagFilter = tag;
      render();
    });
    filterBar.appendChild(btn);
  }
}

function render() {
  if (!user) return;
  document.body.dataset.category = currentCategory;
  document.body.style.setProperty("--active-cat-color", colors[currentCategory]);
  renderTabs();

  const group = records.filter(record => record.category === currentCategory);
  renderFilterPills(group);

  const done = group.filter(record => record.completed).length;
  const percent = group.length ? Math.round(done / group.length * 100) : 0;
  $("category-title").textContent = currentCategory;
  $("category-tagline").textContent = taglines[currentCategory];
  $("progress-copy").textContent = `${done} of ${group.length} done · ${percent}%`;
  $("progress-fill").style.width = `${percent}%`;
  const track = document.querySelector(".progress-track");
  if (track) track.setAttribute("aria-valuenow", String(percent));

  const query = $("search").value.trim().toLocaleLowerCase();
  const visible = group.filter(record => {
    const tags = getRecordTags(record);
    if (activeTagFilter !== "All" && !tags.includes(activeTagFilter)) return false;
    if (!query) return true;
    return record.name.toLocaleLowerCase().includes(query) ||
      tags.some(t => t.toLocaleLowerCase().includes(query));
  });

  $("shown-count").textContent = `Showing ${visible.length} of ${group.length}`;
  $("empty-state").hidden = visible.length > 0;
  const list = $("items");
  list.replaceChildren();

  for (const record of visible) {
    const row = document.createElement("li");
    row.className = `item${record.completed ? " is-done" : ""}`;
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = record.completed;
    checkbox.setAttribute("aria-label", `${record.completed ? "Mark incomplete" : "Mark complete"}: ${record.name}`);
    const check = document.createElement("span");
    check.className = "check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";

    const coverUrl = imageMap.get(record.item_id);
    if (coverUrl) {
      const thumb = document.createElement("img");
      thumb.src = coverUrl;
      thumb.alt = `${record.name} cover`;
      thumb.className = "item-cover";
      thumb.loading = "lazy";
      thumb.onerror = () => thumb.remove();
      label.append(checkbox, check, thumb);
    } else {
      label.append(checkbox, check);
    }

    const info = document.createElement("div");
    info.className = "item-info";

    const text = document.createElement("span");
    text.className = "item-name";
    text.textContent = record.name;
    info.appendChild(text);

    const badges = getRecordTags(record);
    if (badges.length > 0) {
      const metaRow = document.createElement("div");
      metaRow.className = "item-badges";
      for (const badgeText of badges) {
        const badge = document.createElement("span");
        badge.className = "meta-badge";
        badge.textContent = badgeText;
        metaRow.appendChild(badge);
      }
      info.appendChild(metaRow);
    }

    label.appendChild(info);
    row.append(label);

    if (record.is_custom) {
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "delete-item";
      remove.textContent = "×";
      remove.setAttribute("aria-label", `Delete ${record.name}`);
      remove.addEventListener("click", () => deleteCustom(record));
      row.append(remove);
    }
    checkbox.addEventListener("change", () => updateCompletion(record, checkbox.checked));
    list.append(row);
  }
}

async function updateCompletion(record, completed) {
  const previous = record.completed;
  record.completed = completed;
  render();
  setSaveStatus("Saving…");
  const { error } = await client.from("checklist_items")
    .update({ completed })
    .eq("user_id", user.id)
    .eq("item_id", record.item_id);
  if (error) {
    record.completed = previous;
    setSaveStatus(`Couldn't save that change: ${error.message}`, true);
    render();
    return;
  }
  setSaveStatus("Saved to your account.");
}

async function deleteCustom(record) {
  const { error } = await client.from("checklist_items").delete()
    .eq("user_id", user.id)
    .eq("item_id", record.item_id);
  if (error) {
    setSaveStatus(`Couldn't delete that collection: ${error.message}`, true);
    return;
  }
  records = records.filter(item => item.item_id !== record.item_id);
  setSaveStatus("Collection removed.");
  render();
}

injectDynamicControls();

if (!configured) {
  $("setup-message").hidden = false;
} else {
  $("setup-message").hidden = true;
  $("login-form").querySelector("button").disabled = false;
}

$("login-form").addEventListener("submit", async event => {
  event.preventDefault();
  if (!client) return;
  message("Sending your sign-in link…");
  const { error } = await client.auth.signInWithOtp({
    email: $("email").value.trim(),
    options: { emailRedirectTo: window.location.origin }
  });
  if (error) {
    message(`Couldn't send the sign-in link: ${error.message}`, true);
    return;
  }
  message("Check your email for a secure sign-in link. You can close this page while it arrives.");
});

$("sign-out").addEventListener("click", async () => {
  const { error } = await client.auth.signOut();
  if (error) {
    setSaveStatus(`Couldn't sign out: ${error.message}`, true);
    return;
  }
  records = [];
  setSignedIn(null);
});

$("search").addEventListener("input", render);
$("new-category").replaceChildren(...categories.map(category => {
  const option = document.createElement("option");
  option.value = category;
  option.textContent = category;
  return option;
}));
$("new-category").value = currentCategory;
$("tabs").addEventListener("click", event => {
  const tab = event.target.closest(".tab");
  if (tab) $("new-category").value = currentCategory;
});
$("add-form").addEventListener("submit", async event => {
  event.preventDefault();
  const name = $("new-name").value.trim();
  const category = $("new-category").value;
  if (!name || records.some(record => record.category === category && record.name.toLocaleLowerCase() === name.toLocaleLowerCase())) return;
  const item = {
    user_id: user.id,
    item_id: makeId(category, name),
    name,
    category,
    style: "",
    format: category === "Bonus Pages" ? "Digital" : "",
    ink_type: "",
    edition: "",
    completed: false,
    is_custom: true
  };
  const { error } = await client.from("checklist_items").insert(item);
  if (error) {
    setSaveStatus(`Couldn't add that collection: ${error.message}`, true);
    return;
  }
  records.push(item);
  $("new-name").value = "";
  currentCategory = category;
  setSaveStatus("Collection added to your account.");
  render();
});

if (client) {
  const { data: { session } } = await client.auth.getSession();
  setSignedIn(session?.user || null);
  if (session?.user) await loadChecklist();
  client.auth.onAuthStateChange((_event, sessionUpdate) => {
    const nextUser = sessionUpdate?.user || null;
    if (nextUser?.id !== user?.id) {
      setSignedIn(nextUser);
      records = [];
      if (nextUser) void loadChecklist();
    }
  });
}
