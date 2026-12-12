const root = document.documentElement;
const theme = document.querySelector('#theme');
function setTheme(value) {
  root.dataset.theme = value;
  theme.textContent = value === 'dark' ? 'Light mode' : 'Dark mode';
}
try { setTheme(localStorage.getItem('vertex-theme') === 'light' ? 'light' : 'dark'); } catch {}
theme.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('vertex-theme', next); } catch {}
});
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#brief').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const brief = ['Vertex Innovative Hub — Project brief', '', 'Name: ' + data.get('name'), 'Email: ' + data.get('email'), '', data.get('details')].join('\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
  link.download = 'vertex-project-brief.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  const status = document.querySelector('#status');
  status.textContent = 'Your project brief is ready. Check your downloads.';
  status.hidden = false;
});
