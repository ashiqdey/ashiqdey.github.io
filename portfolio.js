(() => {
  const buttonList = [...document.querySelectorAll('[data-mode]')];
  const output = document.querySelector('#format code');
  const formats = {
    draft: { key: 'brief', text: 'Website refresh', type: 'header-two' },
    lexical: { type: 'heading', tag: 'h2', children: [{ type: 'text', text: 'Website refresh' }] }
  };
  for (const button of buttonList) {
    button.addEventListener('click', () => {
      for (const item of buttonList) item.setAttribute('aria-pressed', String(item === button));
      output.textContent = JSON.stringify(formats[button.dataset.mode], null, 2);
    });
  }
})();
