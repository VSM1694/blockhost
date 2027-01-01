const agent = navigator.userAgent;
const os = /Android|iPhone|iPad/.test(agent) ? '' : /Windows/.test(agent) ? 'Windows' : /Mac/.test(agent) ? 'Mac' : /Linux/.test(agent) ? 'Linux' : '';
const card = os && document.querySelector(`[data-os="${os}"]`);
if (card) { card.classList.add('you'); document.getElementById('main').textContent = `Download for ${os}`; }
