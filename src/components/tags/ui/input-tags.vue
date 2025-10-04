<script setup lang="ts">
import { InputText } from "primevue";
import type { teg } from "../../../types/IAccount";

const model = defineModel<string>();
</script>

<template>
  <div class="contain-tags">
    <InputText v-model="model" class="w-full" placeholder="Значение" />
  </div>
</template>

<style scoped></style>
