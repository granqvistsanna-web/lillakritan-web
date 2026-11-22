// Fler OSMO-effekter. Stilarna finns i effekter.css. Inga bibliotek.
document.documentElement.classList.add('fx');

// Spelrutan: videon tonar in när YouTube har laddat (load bubblar inte och når inte window, så document i capture)
document.addEventListener('load', e => { if (e.target.tagName === 'IFRAME') e.target.classList.add('klar'); }, true);
