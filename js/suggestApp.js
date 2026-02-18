import { createApp, ref, onMounted } from "vue";

const STORAGE_KEY = "suggestions";

export function initSuggestions() {
  createApp({
    setup() {
      const name = ref("");
      const url = ref("");
      const category = ref("");
      const price = ref("");
      const reason = ref("");

      const suggestions = ref([]);
      const editingId = ref(null);
      const editingReason = ref("");

      onMounted(function () {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          suggestions.value = JSON.parse(saved);
        }
      });

      function saveSuggestions() {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(suggestions.value)
        );
      }

      function handleSubmit() {
        const trimmedName = name.value.trim();
        const trimmedReason = reason.value.trim();
        const parsedPrice = parseFloat(price.value);

        if (trimmedName.length < 2) {
          alert("Name must be at least 2 characters long.");
          return;
        }

        if (isNaN(parsedPrice) || parsedPrice <= 0) {
          alert("Price must be a positive number.");
          return;
        }

        if (trimmedReason.length < 10) {
          alert("Reason must be at least 10 characters long.");
          return;
        }

        suggestions.value.push({
          id: Date.now(),
          name: trimmedName,
          url: url.value.trim(),
          category: category.value,
          price: parsedPrice,
          reason: trimmedReason,
        });

        saveSuggestions();

        name.value = "";
        url.value = "";
        category.value = "";
        price.value = "";
        reason.value = "";
      }

      function startEditing(item) {
        editingId.value = item.id;
        editingReason.value = item.reason;
      }

      function finishEditing(item) {
        const trimmed = editingReason.value.trim();

        if (trimmed.length < 10) {
          alert("Reason must be at least 10 characters long.");
          return;
        }

        item.reason = trimmed;
        saveSuggestions();
        editingId.value = null;
        editingReason.value = "";
      }

      return {
        name,
        url,
        category,
        price,
        reason,
        suggestions,
        editingId,
        editingReason,
        handleSubmit,
        startEditing,
        finishEditing,
      };
    },
    template: `
      <section class="suggest">
        <form class="suggest-form" @submit.prevent="handleSubmit">
          <div class="suggest-form__group">
            <label class="suggest-form__label" for="suggest-name">Name</label>
            <input
              class="suggest-form__input"
              type="text"
              id="suggest-name"
              v-model="name"
              required
              minlength="2"
              maxlength="100"
              placeholder="e.g. Disney+"
            />
          </div>
          <div class="suggest-form__group">
            <label class="suggest-form__label" for="suggest-url">Website</label>
            <input
              class="suggest-form__input"
              type="url"
              id="suggest-url"
              v-model="url"
              placeholder="https://..."
            />
          </div>
          <div class="suggest-form__group">
            <label class="suggest-form__label" for="suggest-category">Category</label>
            <select
              class="suggest-form__select"
              id="suggest-category"
              v-model="category"
              required
            >
              <option value="" disabled>Choose a category</option>
              <option value="Video">Video</option>
              <option value="Music">Music</option>
              <option value="Education">Education</option>
              <option value="AI & Productivity">AI & Productivity</option>
            </select>
          </div>
          <div class="suggest-form__group">
            <label class="suggest-form__label" for="suggest-price">Price ($ per month)</label>
            <input
              class="suggest-form__input"
              type="number"
              id="suggest-price"
              v-model="price"
              required
              min="0.01"
              max="9999"
              step="0.01"
              placeholder="9.99"
            />
          </div>
          <div class="suggest-form__group">
            <label class="suggest-form__label" for="suggest-reason">Why should we add this?</label>
            <textarea
              class="suggest-form__textarea"
              id="suggest-reason"
              v-model="reason"
              required
              minlength="10"
              maxlength="500"
              rows="3"
              placeholder="Tell us why this service deserves a spot on SubCentral"
            ></textarea>
          </div>
          <button class="button button--primary suggest-form__submit" type="submit">
            Submit Suggestion
          </button>
        </form>
      </section>
      <section class="suggestions">
        <div class="suggestions__list">
          <article class="suggestion" v-for="item in suggestions" :key="item.id">
            <div class="suggestion__header">
              <h3 class="suggestion__name">{{ item.name }}</h3>
              <span class="suggestion__category">{{ item.category }}</span>
            </div>
            <textarea
              v-if="editingId === item.id"
              class="suggest-form__textarea"
              v-model="editingReason"
              rows="3"
            ></textarea>
            <p v-else class="suggestion__reason">{{ item.reason }}</p>
            <div class="suggestion__footer">
              <span class="suggestion__price">
                {{"$" + item.price.toFixed(2) + "/mo"}}
              </span>
              <a
                v-if="item.url"
                class="suggestion__link"
                :href="item.url"
                target="_blank"
              >
                {{ item.url }}
              </a>
              <button
                v-if="editingId === item.id"
                class="suggestion__edit-btn button button--secondary"
                type="button"
                @click="finishEditing(item)"
              >
                Save
              </button>
              <button
                v-else
                class="suggestion__edit-btn button button--secondary"
                type="button"
                @click="startEditing(item)"
              >
                Edit
              </button>
            </div>
          </article>
        </div>
      </section>
    `,
  }).mount("#suggest-app");
}
