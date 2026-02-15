(function () {
  var STORAGE_KEY = "suggestions";
  var suggestions = [];

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("suggest-form");
    var list = document.getElementById("suggestions-list");
    var template = document.getElementById("suggestion-template");

    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      suggestions = JSON.parse(saved);
      suggestions.forEach(function (item) {
        renderSuggestion(item, list, template);
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.elements["name"].value.trim();
      var url = form.elements["url"].value.trim();
      var category = form.elements["category"].value;
      var price = parseFloat(form.elements["price"].value);
      var reason = form.elements["reason"].value.trim();

      if (name.length < 2) {
        alert("Name must be at least 2 characters long.");
        return;
      }

      if (isNaN(price) || price <= 0) {
        alert("Price must be a positive number.");
        return;
      }

      if (reason.length < 10) {
        alert("Reason must be at least 10 characters long.");
        return;
      }

      var suggestion = {
        id: Date.now(),
        name: name,
        url: url,
        category: category,
        price: price,
        reason: reason,
      };

      suggestions.push(suggestion);
      saveSuggestions();
      renderSuggestion(suggestion, list, template);
      form.reset();
    });

    list.addEventListener("click", function (event) {
      var button = event.target.closest(".suggestion__edit-btn");
      if (!button) {
        return;
      }

      var article = button.closest(".suggestion");
      var id = Number(article.dataset.id);

      if (button.textContent === "Edit") {
        startEditing(article, id);
      } else {
        finishEditing(article, id);
      }
    });
  });

  function renderSuggestion(item, list, template) {
    var clone = template.content.cloneNode(true);
    var article = clone.querySelector(".suggestion");

    article.dataset.id = item.id;
    clone.querySelector(".suggestion__name").textContent = item.name;
    clone.querySelector(".suggestion__category").textContent = item.category;
    clone.querySelector(".suggestion__reason").textContent = item.reason;
    clone.querySelector(".suggestion__price").textContent =
      "$" + item.price.toFixed(2) + "/mo";

    var link = clone.querySelector(".suggestion__link");
    if (item.url) {
      link.href = item.url;
      link.textContent = item.url;
    } else {
      link.style.display = "none";
    }

    list.appendChild(clone);
  }

  function saveSuggestions() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(suggestions));
  }

  function startEditing(article, id) {
    var reasonEl = article.querySelector(".suggestion__reason");
    var button = article.querySelector(".suggestion__edit-btn");

    var textarea = document.createElement("textarea");
    textarea.className = "suggest-form__textarea";
    textarea.value = reasonEl.textContent;
    textarea.rows = 3;

    reasonEl.replaceWith(textarea);
    button.textContent = "Save";
  }

  function finishEditing(article, id) {
    var textarea = article.querySelector("textarea");
    var button = article.querySelector(".suggestion__edit-btn");
    var newReason = textarea.value.trim();

    if (newReason.length < 10) {
      alert("Reason must be at least 10 characters long.");
      return;
    }

    for (var i = 0; i < suggestions.length; i++) {
      if (suggestions[i].id === id) {
        suggestions[i].reason = newReason;
        break;
      }
    }
    saveSuggestions();

    var p = document.createElement("p");
    p.className = "suggestion__reason";
    p.textContent = newReason;

    textarea.replaceWith(p);
    button.textContent = "Edit";
  }
})();
