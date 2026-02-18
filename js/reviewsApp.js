import { createApp, ref, onMounted } from "vue";

export function initReviews() {
  const API_URL = "https://jsonplaceholder.typicode.com/comments";

  createApp({
    setup() {
      const reviews = ref([]);
      const loading = ref(false);
      const error = ref(null);

      function loadReviews() {
        reviews.value = [];
        error.value = null;
        loading.value = true;

        const postId = Math.floor(Math.random() * 100) + 1;

        fetch(API_URL + "?postId=" + postId)
          .then(function (response) {
            if (!response.ok) {
              const err = new Error(response.status);
              err.status = response.status;
              throw err;
            }
            return response.json();
          })
          .then(function (comments) {
            loading.value = false;
            reviews.value = comments;
          })
          .catch(function (err) {
            loading.value = false;

            if (!navigator.onLine || err instanceof TypeError) {
              error.value =
                "Could not connect. Check your internet connection.";
            } else if (err.status === 404) {
              error.value = "The requested resource was not found.";
            } else if (err.status >= 500) {
              error.value =
                "The server encountered an error. Please try again later.";
            } else {
              error.value = "Something went wrong. Please try again.";
            }
          });
      }

      onMounted(loadReviews);

      return { reviews, loading, error, loadReviews };
    },
    template: `
      <div class="reviews__header">
        <h2 class="reviews__title">User Reviews</h2>
        <button
          class="button button--primary reviews__btn"
          type="button"
          @click="loadReviews"
        >
          Load Reviews
        </button>
      </div>
      <div class="reviews__loader" v-if="loading"></div>
      <div class="reviews__error" v-if="error">{{ error }}</div>
      <div class="reviews__list" v-if="reviews.length">
        <article class="review" v-for="review in reviews" :key="review.id">
          <h3 class="review__name">{{ review.name }}</h3>
          <span class="review__email">{{ review.email }}</span>
          <p class="review__body">{{ review.body }}</p>
        </article>
      </div>
    `,
  }).mount("#reviews-app");
}
