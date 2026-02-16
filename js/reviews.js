(function () {
  var API_URL = "https://jsonplaceholder.typicode.com/comments";

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("load-reviews");
    var list = document.getElementById("reviews-list");
    var loader = document.getElementById("reviews-loader");
    var error = document.getElementById("reviews-error");
    var template = document.getElementById("review-template");

    function loadReviews() {
      list.innerHTML = "";
      error.style.display = "none";
      loader.style.display = "block";

      var postId = Math.floor(Math.random() * 100) + 1;

      fetch(API_URL + "?postId=" + postId)
        .then(function (response) {
          if (!response.ok) {
            var err = new Error(response.status);
            err.status = response.status;
            throw err;
          }
          return response.json();
        })
        .then(function (comments) {
          loader.style.display = "none";

          comments.forEach(function (item) {
            var clone = template.content.cloneNode(true);
            clone.querySelector(".review__name").textContent = item.name;
            clone.querySelector(".review__email").textContent = item.email;
            clone.querySelector(".review__body").textContent = item.body;
            list.appendChild(clone);
          });
        })
        .catch(function (err) {
          loader.style.display = "none";

          if (!navigator.onLine || err instanceof TypeError) {
            error.textContent =
              "Could not connect. Check your internet connection.";
          } else if (err.status === 404) {
            error.textContent = "The requested resource was not found.";
          } else if (err.status >= 500) {
            error.textContent =
              "The server encountered an error. Please try again later.";
          } else {
            error.textContent = "Something went wrong. Please try again.";
          }

          error.style.display = "block";
        });
    }

    button.addEventListener("click", loadReviews);

    loadReviews();
  });
})();
