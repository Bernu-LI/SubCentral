import { createApp } from "vue";

export function initLoadTime() {
  window.addEventListener("load", function () {
    const seconds = (performance.now() / 1000).toFixed(3);

    createApp({
      setup() {
        return { seconds };
      },
      template: `
        <p class="footer__load-time">Page loaded in {{ seconds }} seconds</p>
      `,
    }).mount("#load-time-app");
  });
}
