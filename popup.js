document.getElementById('get-title').addEventListener('click', () => {
  const titleEl = document.getElementById('title');
  titleEl.textContent = 'Loading...';

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (chrome.runtime.lastError) {
      titleEl.textContent = 'Error: ' + chrome.runtime.lastError.message;
      return;
    }

    if (!tabs || tabs.length === 0) {
      titleEl.textContent = 'No active tab found';
      return;
    }

    const title = tabs[0].title || 'No title';
    titleEl.textContent = title;
  });
});
