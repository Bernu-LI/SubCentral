import { createApp } from "vue";

export function initActiveNav() {
  const currentPath =
    location.pathname === "/" ? "/index.html" : location.pathname;

  createApp({
    setup() {
      const links = [
        { href: "/index.html", text: "Home" },
        { href: "/pricing.html", text: "Pricing" },
        { href: "/about.html", text: "About" },
        { href: "/pages/about.html", text: "Team" },
        { href: "/suggest.html", text: "Suggest" },
      ];

      return { links, currentPath };
    },
    template: `
      <ul class="nav__list">
        <li class="nav__item" v-for="link in links" :key="link.href">
          <a
            class="nav__link"
            :class="{ 'nav__link--active': link.href === currentPath }"
            :href="link.href"
          >
            {{ link.text }}
          </a>
        </li>
      </ul>
    `,
  }).mount("#nav-app");
}
