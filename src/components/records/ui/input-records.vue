<script setup lang="ts">
import { Select } from "primevue";
import { ref } from "vue";

const selectedCity = defineModel<string>();
const cities = ref([
  { name: "New York", code: "NY" },
  { name: "Rome", code: "RM" },
]);
</script>

<template>
  <div class="card flex justify-center">
    <Select
      v-model="selectedCity"
      :options="cities"
      optionLabel="name"
      placeholder="Выбрать тип записи"
      class="w-full md:w-56"
    />
  </div>
</template>
