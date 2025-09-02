async function fetchEntries() {
  const res = await fetch('/api/entries?limit=50');
  const data = await res.json();
  if (!data.ok) { throw new Error(data.error || 'Failed to load'); }
  return data.items || [];
}

function renderEntries(items) {
  const list = document.getElementById('entries');
  list.innerHTML = '';
  items.slice().reverse().forEach(x => {
    const li = document.createElement('li');
    li.className = 'item';
    const date = new Date(x.created_at).toLocaleString();
    li.innerHTML = `<div><span class="badge">${x.emotion}</span> <strong>${(x.score*100).toFixed(0)}% positive</strong></div>
                    <div style="opacity:.9">${x.text}</div>
                    <div style="font-size:.8rem;opacity:.7">${date}</div>`;
    list.appendChild(li);
  });
}

let chart;

function renderChart(items) {
  const ctx = document.getElementById('moodChart');
  const labels = items.map(x => new Date(x.created_at).toLocaleDateString());
  const values = items.map(x => x.score);

  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Positivity (0–1)',
        data: values,
        borderWidth: 2,
        tension: 0.25
      }]
    },
    options: {
      scales: { y: { suggestedMin: 0, suggestedMax: 1 } },
      plugins: { legend: { display: true } }
    }
  });
}

async function bootstrap() {
  try {
    const items = await fetchEntries();
    renderEntries(items);
    renderChart(items);
  } catch (e) {
    document.getElementById('status').textContent = e.message;
  }
}

document.getElementById('submitBtn').addEventListener('click', async () => {
  const textEl = document.getElementById('entryText');
  const status = document.getElementById('status');
  const payload = { text: textEl.value.trim() };
  if (!payload.text) return;

  try {
    status.textContent = 'Analyzing…';
    const res = await fetch('/api/entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Failed');
    textEl.value = '';

    // reload
    const items = await fetchEntries();
    renderEntries(items);
    renderChart(items);
    status.textContent = 'Saved ✔';
    setTimeout(() => status.textContent = '', 1500);
  } catch (e) {
    status.textContent = e.message;
  }
});

bootstrap();
