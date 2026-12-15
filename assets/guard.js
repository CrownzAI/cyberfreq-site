// Stops other sites from showing CyberFreq inside a hidden frame to trick
// clicks (clickjacking). GitHub Pages can't send the X-Frame-Options or
// frame-ancestors headers, so the page refuses to be framed itself.
if (window.top !== window.self) {
  try {
    window.top.location = window.self.location.href
  } catch (e) {
    document.documentElement.style.display = 'none'
  }
}
