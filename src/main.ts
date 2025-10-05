import { createApp } from "vue";
import { PrimeVue } from "@primevue/core";
import { createPinia } from "pinia";
import "./style.css";
import App from "./App.vue";
import Aura from "@primeuix/themes/aura";
import { ToastService } from "primevue";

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
app.use(ToastService);

app.mount("#app");
