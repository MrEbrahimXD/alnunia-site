// Set current year in footers
document.querySelectorAll('#year').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// Update App Store link once you have it.
// Replace the value below with your real App Store URL.
var APP_STORE_URL = '#';
var link = document.getElementById('appstore-link');
if (link && APP_STORE_URL !== '#') {
  link.href = APP_STORE_URL;
}
