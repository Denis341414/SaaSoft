<script setup lang="ts">
import { Select } from "primevue";
import { ref } from "vue";

const selectedRecors = defineModel<string>();
const recods = ref([
  { name: "LDAP", code: "NY" },
  { name: "Локальный", code: "RM" },
]);
</script>

<template>
  <div class="card flex justify-center">
    <Select
      v-model="selectedRecors"
      :options="recods"
      optionLabel="name"
      placeholder="Выбрать тип записи"
      class="w-full md:w-56"
    />
  </div>
</template>
