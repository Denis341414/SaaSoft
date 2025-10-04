import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { createPinia } from "pinia";
import Aura from "@primeuix/themes/aura";
import { PrimeVue } from "@primevue/core";

const app = createApp(App);
app.use(createPinia());
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: "Light",
    },
  },
});

app.mount("#app");
