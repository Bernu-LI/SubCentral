(function () {
  window.addEventListener("load", function () {
    var loadTime = (performance.now() / 1000).toFixed(3);
    var footer = document.querySelector(".footer");
    var loadTimeElement = document.createElement("p");
    loadTimeElement.className = "footer__load-time";
    loadTimeElement.textContent = "Page loaded in " + loadTime + " seconds";
    footer.appendChild(loadTimeElement);
  });
})();

(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var currentPath = document.location.pathname;
    if (currentPath === "/") {
      currentPath = "/index.html";
    }
    var links = document.querySelectorAll(".nav__link");

    links.forEach(function (link) {
      var linkPath = new URL(link.href).pathname;
      if (linkPath === currentPath) {
        link.classList.add("nav__link--active");
      }
    });
  });
})();
