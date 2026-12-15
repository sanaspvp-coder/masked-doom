const list = document.querySelector("#sceneList");
const empty = document.querySelector("#emptyState");
const count = document.querySelector("#sceneCount");
const template = document.querySelector("#sceneTemplate");
const storageKey = "voiceover-desk-scenes-v1";

function readScenes() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function getData(card) {
  return {
    title: card.querySelector(".scene-name").value,
    speaker: card.querySelector(".speaker").value,
    direction: card.querySelector(".direction").value,
    dialogue: card.querySelector(".dialogue").value
  };
}

function save() {
  const scenes = [...list.querySelectorAll(".scene")].map(getData);
  localStorage.setItem(storageKey, JSON.stringify(scenes));
  empty.hidden = scenes.length > 0;
  count.textContent = `${scenes.length} scene${scenes.length === 1 ? "" : "s"}`;
}

function addScene(data = {}) {
  const card = template.content.firstElementChild.cloneNode(true);
  card.querySelector(".scene-name").value = data.title || "";
  card.querySelector(".speaker").value = data.speaker || "";
  card.querySelector(".direction").value = data.direction || "";
  card.querySelector(".dialogue").value = data.dialogue || "";
  card.querySelectorAll("input, textarea").forEach(field => field.addEventListener("input", save));
  card.querySelector(".remove").addEventListener("click", () => {
    card.remove();
    save();
  });
  list.append(card);
  save();
}

document.querySelector("#addBtn").addEventListener("click", () => addScene());

document.querySelector("#exportBtn").addEventListener("click", () => {
  const scenes = [...list.querySelectorAll(".scene")].map(getData);
  if (!scenes.length) {
    alert("Add at least one scene before exporting.");
    return;
  }
  const output = scenes.map((scene, index) => {
    const heading = scene.title.trim() || `Scene ${index + 1}`;
    const speaker = scene.speaker.trim() || "Unassigned speaker";
    const direction = scene.direction.trim();
    return [
      `SCENE ${index + 1} — ${heading}`,
      `Speaker: ${speaker}`,
      direction ? `Voice direction: ${direction}` : "",
      scene.dialogue.trim(),
      ""
    ].filter(Boolean).join("\n");
  }).join("\n");
  const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "voiceover-script.txt";
  link.click();
  URL.revokeObjectURL(url);
});

readScenes().forEach(addScene);
save();