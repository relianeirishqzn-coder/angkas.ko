// Shared helper used by the "close app" popup/dialog buttons.
function closeApp() {
  if (window.navigator && window.navigator.app) {
    navigator.app.exitApp();
  } else if (window.navigator && window.navigator.device) {
    navigator.device.exitApp();
  } else {
    window.close();
  }
}
