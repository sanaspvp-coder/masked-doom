const list = document.querySelector("#sceneList");
const empty = document.querySelector("#emptyState");
const count = document.querySelector("#sceneCount");
const template = document.querySelector("#sceneTemplate");
const storageKey = "voiceover-desk-scenes-v1";

function readScenes() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(saved) ? saved.filter(item => item && typeof item === "object") : [];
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
  try {
    localStorage.setItem(storageKey, JSON.stringify(scenes));
    setStatus("Saved in this browser.");
  } catch {
    setStatus("Could not save locally. Export a backup to keep your work.", true);
  }
  empty.hidden = scenes.length > 0;
  count.textContent = `${scenes.length} scene${scenes.length === 1 ? "" : "s"}`;
}

function setStatus(message, warning = false) {
  const status = document.querySelector("#saveStatus");
  status.textContent = message;
  status.dataset.warning = warning ? "true" : "false";
}

function addScene(data = {}) {
  const card = template.content.firstElementChild.cloneNode(true);
  card.querySelector(".scene-name").value = typeof data.title === "string" ? data.title : "";
  card.querySelector(".speaker").value = typeof data.speaker === "string" ? data.speaker : "";
  card.querySelector(".direction").value = typeof data.direction === "string" ? data.direction : "";
  card.querySelector(".dialogue").value = typeof data.dialogue === "string" ? data.dialogue : "";
  card.querySelectorAll("input, textarea").forEach(field => field.addEventListener("input", save));
  card.querySelector(".remove").addEventListener("click", () => {
    card.remove();
    save();
  });
  list.append(card);
  save();
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function scriptText(scenes) {
  return scenes.map((scene, index) => {
    const heading = scene.title.trim() || `Scene ${index + 1}`;
    const speaker = scene.speaker.trim() || "Unassigned speaker";
    const direction = scene.direction.trim();
    return [
      `SCENE ${index + 1} — ${heading}`,
      `Speaker: ${speaker}`,
      direction ? `Voice direction: ${direction}` : "",
      scene.dialogue.trim()
    ].filter(Boolean).join("\n");
  }).join("\n\n");
}

document.querySelector("#addBtn").addEventListener("click", () => addScene());

document.querySelector("#exportBtn").addEventListener("click", () => {
  const scenes = [...list.querySelectorAll(".scene")].map(getData);
  if (!scenes.length) {
    setStatus("Add at least one scene before exporting.", true);
    return;
  }
  downloadFile("voiceover-script.txt", scriptText(scenes), "text/plain;charset=utf-8");
  setStatus("Text script exported.");
});

document.querySelector("#dialogueExportBtn").addEventListener("click", () => {
  const scenes = [...list.querySelectorAll(".scene")].map(getData);
  const lines = scenes.map(scene => scene.dialogue.trim()).filter(Boolean);
  if (!lines.length) {
    setStatus("Add dialogue before exporting.", true);
    return;
  }
  downloadFile("voiceover-dialogue-only.txt", lines.join("\\n"), "text/plain;charset=utf-8");
  setStatus("Dialogue-only script exported without scene or speaker labels.");
});

document.querySelector("#backupBtn").addEventListener("click", () => {
  const scenes = [...list.querySelectorAll(".scene")].map(getData);
  downloadFile("voiceover-desk-backup.json", JSON.stringify({ version: 1, scenes }, null, 2), "application/json");
  setStatus("JSON backup exported.");
});

document.querySelector("#importInput").addEventListener("change", async event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const scenes = Array.isArray(parsed) ? parsed : parsed.scenes;
    if (!Array.isArray(scenes) || !scenes.every(item => item && typeof item === "object")) {
      throw new Error("The file does not contain a valid scene list.");
    }
    list.replaceChildren();
    scenes.forEach(addScene);
    save();
    setStatus(`Imported ${scenes.length} scene${scenes.length === 1 ? "" : "s"}.`);
  } catch (error) {
    setStatus(error.message || "Could not import that file.", true);
  } finally {
    event.target.value = "";
  }
});

readScenes().forEach(addScene);
save();