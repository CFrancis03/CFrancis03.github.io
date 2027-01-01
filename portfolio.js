const root = document.documentElement;
const themeButton = document.querySelector('.theme');
function applyTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', dark);
  themeButton.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#1c211f' : '#fffdf6';
}
applyTheme(root.dataset.theme === 'dark');
themeButton.hidden = false;
themeButton.onclick = () => {
  applyTheme(root.dataset.theme !== 'dark');
  try { localStorage.setItem('theme-preference', root.dataset.theme); } catch {}
};

const projects = document.querySelector('#projects');
if (projects) {
  const articles = [...projects.querySelectorAll('article')];
  const filters = projects.querySelector('.filters');
  const viewAll = projects.querySelector('.all');
  const select = (category) => {
    let count = 0;
    for (const article of articles) {
      article.hidden = category !== 'all' && !article.dataset.topics.split(' ').includes(category);
      if (!article.hidden) count++;
    }
    for (const button of filters.children) {
      button.setAttribute('aria-pressed', button.dataset.filter === category);
    }
    viewAll.hidden = category === 'all';
    projects.querySelector('[role="status"]').textContent = count + ' projects shown';
  };
  filters.hidden = false;
  for (const button of filters.children) button.onclick = () => select(button.dataset.filter);
  viewAll.onclick = () => {
    const next = articles.find(article => article.hidden);
    select('all');
    if (next) {
      next.tabIndex = -1;
      next.focus({preventScroll:true});
      next.scrollIntoView({block:'nearest'});
    }
  };
  select('featured');

  // With scripting disabled, the complete articles and links stay in the document.
  const dialog = document.querySelector('dialog');
  if (dialog.showModal) {
    const body = dialog.querySelector('.body');
    const close = dialog.querySelector('.close');
    close.onclick = () => dialog.close();
    dialog.onclick = event => {
      const box = dialog.getBoundingClientRect();
      if (event.target !== dialog) return;
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    };
    for (const card of projects.querySelectorAll('.gallery article')) {
      const info = card.querySelector('.info');
      const heading = card.querySelector('h3');
      const trigger = document.createElement('button');
      trigger.setAttribute('aria-haspopup','dialog');
      trigger.textContent = heading.textContent;
      heading.replaceChildren(trigger);
      info.remove();
      trigger.onclick = () => {
        dialog.querySelector('h2').textContent = trigger.textContent;
        body.replaceChildren(info);
        dialog.showModal();
        dialog.scrollTop = 0;
      };
    }
  }
} else {
  function revealSection() {
    const target = document.getElementById(location.hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
  }
  revealSection();
  window.addEventListener('hashchange', revealSection);
}
