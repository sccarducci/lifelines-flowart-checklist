import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const categories = ["Trace", "Dot", "Color", "Stitch", "Bonus Pages"];
const colors = { Trace: "#2a8a3c", Dot: "#1b6bb5", Color: "#6b2fa0", Stitch: "#b0642c", "Bonus Pages": "#d0568a" };
const taglines = { Trace: "to unwind", Dot: "to discover", Color: "to calm", Stitch: "to soothe", "Bonus Pages": "downloadable" };
const catalog = {
  Trace: "A Little Me Time|Beautiful Horizons|Brunch in Bloom|Desert Dreams|Fall Harvest|Gingerbread Delight|Jungle Oasis|Life with Pets|Once Upon a Bookshelf|Pack Your Bags|Peaceful Pause|Radiant Botanicals|Style Your Space|Tied with a Bow|Tropical Paradise|Wild Style|Woodland Whimsy",
  Dot: "Americana|Birdsong in Bloom|Botanicals|Cabin Getaway|Café Comforts|Coastal Calm|Corner Café|Cottage Garden|Cozy Comforts|Cozy Companions|Cozy Cottage|Day at the Beach|Deck the Halls|Enchanted Forest|Enchanted Magic|Everyday Inspiration|Frosted Village|Furry Friends|Groovy Vibes|Holiday Helpers|Hometown Charm|In Full Bloom|Into the Deep|Into the Galaxy|Into the Wild|Landscapes|Lovestruck|Majestic Earth|Mediterranean|Merry Moments|Mindful Mandalas|Moonlit Garden|Museum Masterpieces|Natural Flow|Nature|Nature Walk|Nature's Wonders|Paws & Purrs|Plant Paradise|Pocket Positivity|Postcard Places|Pretty Petals|Pumpkins & Pastures|Secret Garden|Small Town Serenity|Snow Day|Snowed In|Snowflake Serenity|Sparkle & Shine|Spooky Season|Strolling Through Fall|Sunny Days|Sweater Weather|Sweetened with Love|The Great Outdoors|The North Pole|Wags & Whiskers|Winter's Glow|Winter Wonderland",
  Color: "Animals|Citrus Coastline|Fall is in the Air|Foliage & Flowers|Foodie Fun|Fragrant Blooms|Frightful Fun|Home for the Holidays|Snowy Village|Wildlife|Winter Cheer",
  Stitch: "Bloom by Bloom|Farmstand Favorites|Flutter & Flight|Garden Friends|Heart & Home|Home Sweet Home|Homegrown Garden|Sincerely Yours|Songbird Symphony|Spring Splendor|The Bloom Collection|The Cozy Life|Tranquil Waters",
  "Bonus Pages": "Back to School|Black Friday|Botanicals|Brunch in Bloom|Café Comforts|Coastal Calm|Cottage Garden|Deck the Halls|Enchanted Magic|Fall Harvest|Father's Day|First Day of Fall|Frosted Village|Furry Friends|Gingerbread Delight|Holiday Gift Tags|Holiday Helpers|Into the Deep|Into the Galaxy|Into the Wild|Landscapes|Majestic Earth|Moonlit Garden|Nature's Wonders|Plant Paradise|Pocket Positivity|Postcard Places|Pretty Petals|Small Town Serenity|Snowed In|Snowflake Serenity|Stitch-by-Line Sample|Stitch-by-Line Test Stitches|Style Your Space|Summer Vacation|The North Pole|Tropical Paradise|Winter's Glow|Winter Wonderland|Woodland Whimsy"
};
const makeId = (category, name) => `${category}::${name.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
const seedItems = categories.flatMap(category => catalog[category].split("|").map(name => ({
  item_id: makeId(category, name),
  name,
  category,
  style: "",
  format: category === "Bonus Pages" ? "Digital" : "",
  ink_type: "",
  edition: "",
  completed: false,
  is_custom: false
})));
const config = window.CHECKLIST_CONFIG || {};
const configured = config.supabaseUrl && config.supabaseAnonKey &&
  !config.supabaseUrl.includes("YOUR_PROJECT_ID") && !config.supabaseAnonKey.includes("YOUR_SUPABASE");
const client = configured ? createClient(config.supabaseUrl, config.supabaseAnonKey) : null;

const $ = id => document.getElementById(id);
let user = null;
let records = [];
let currentCategory = "Trace";
let busy = false;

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
  if (user) $("user-email").textContent = user.email || "your account";
}

async function loadChecklist() {
  if (!client || !user || busy) return;
  busy = true;
  setSaveStatus("Loading your checklist…");
  try {
    const { data, error } = await client.from("checklist_items").select("*").order("name");
    if (error) throw error;
    if (data.length === 0) {
      const { error: seedError } = await client.from("checklist_items").upsert(
        seedItems.map(item => ({ ...item, user_id: user.id })),
        { onConflict: "user_id,item_id", ignoreDuplicates: true }
      );
      if (seedError) throw seedError;
      const { data: seeded, error: readError } = await client.from("checklist_items").select("*").order("name");
      if (readError) throw readError;
      records = seeded;
    } else {
      records = data;
    }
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
      $("search").value = "";
      render();
    });
    tabs.append(button);
  }
}

function render() {
  if (!user) return;
  document.body.dataset.category = currentCategory;
  renderTabs();
  const group = records.filter(record => record.category === currentCategory);
  const done = group.filter(record => record.completed).length;
  const percent = group.length ? Math.round(done / group.length * 100) : 0;
  $("category-title").textContent = currentCategory;
  $("category-tagline").textContent = taglines[currentCategory];
  $("progress-copy").textContent = `${done} of ${group.length} done · ${percent}%`;
  $("progress-fill").style.width = `${percent}%`;
  $(".progress-track").setAttribute("aria-valuenow", String(percent));
  const query = $("search").value.trim().toLocaleLowerCase();
  const visible = group.filter(record => record.name.toLocaleLowerCase().includes(query));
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
    const text = document.createElement("span");
    text.className = "item-name";
    text.textContent = record.name;
    label.append(checkbox, check, text);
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
