// Points the download buttons at the newest release.
// If GitHub can't be reached, they keep the link written in the page.
const repo = 'fidel-stack/expense-tracker-releases';

fetch(`https://api.github.com/repos/${repo}/releases/latest`)
  .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
  .then(release => {
    const apk = (release.assets || []).find(a => a.name.endsWith('.apk'));
    if (!apk || !apk.browser_download_url.startsWith(`https://github.com/${repo}/releases/download/`)) return;
    document.querySelectorAll('[data-apk]').forEach(a => { a.href = apk.browser_download_url; });
    document.querySelector('[data-version]').textContent = release.tag_name.replace(/^v/, '');
    document.querySelector('[data-size]').textContent = Math.round(apk.size / 1e6);
  })
  .catch(() => {});
