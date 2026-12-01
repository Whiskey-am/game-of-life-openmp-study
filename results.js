const explorer = document.querySelector("#runtime-explorer");
const gridSelect = document.querySelector("#grid-size");
const summary = document.querySelector("#runtime-summary");
const bars = document.querySelector("#runtime-bars");
const groups = Array.from(document.querySelectorAll("#runtime-table tbody"));

function makeBar(run, longestTime) {
  const item = document.createElement("li");

  const label = document.createElement("span");
  label.textContent = run.threads === 1 ? "1 thread" : `${run.threads} threads`;

  const track = document.createElement("span");
  track.className = "runtime-track";

  const fill = document.createElement("span");
  fill.className = "runtime-fill";
  fill.style.width = `${(run.seconds / longestTime) * 100}%`;

  track.append(fill);
  item.append(label, track);
  return item;
}

function updateResults() {
  const selectedGroup = groups.find(
    (group) => group.dataset.grid === gridSelect.value
  );

  if (!selectedGroup) {
    return;
  }

  const runs = Array.from(selectedGroup.rows, (row) => ({
    threads: Number(row.querySelector('th[scope="row"]').textContent),
    seconds: Number(row.querySelector("td").textContent)
  }));

  const longestTime = Math.max(...runs.map((run) => run.seconds));
  const fastest = runs.reduce((best, run) =>
    run.seconds < best.seconds ? run : best
  );

  for (const group of groups) {
    group.hidden = group !== selectedGroup;
  }

  const threadLabel = fastest.threads === 1 ? "thread" : "threads";
  summary.textContent =
    `The shortest measured time was ${fastest.seconds.toFixed(6)} s ` +
    `with ${fastest.threads} ${threadLabel}.`;

  bars.replaceChildren(...runs.map((run) => makeBar(run, longestTime)));
  explorer.hidden = false;
}

gridSelect.addEventListener("change", updateResults);
updateResults();