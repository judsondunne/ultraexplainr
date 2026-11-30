const items = [
  { id: "ridge", show: true },
  { id: "locava", show: true },
  { id: "notes", show: false },
];

function visibleIds(source) {
  return source.filter((item) => item.show).map((item) => item.id);
}

const stale = visibleIds(items);

function toggle(id) {
  const item = items.find((row) => row.id === id);
  item.show = !item.show;
}

toggle("notes");

const fresh = visibleIds(items);

const result = {
  afterToggle: "notes",
  staleRendered: stale,
  liveRendered: fresh,
  staleCount: stale.length,
  liveCount: fresh.length,
};

console.log(JSON.stringify(result, null, 2));
