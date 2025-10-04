<script setup lang="ts">
import { Password } from "primevue";

const model = defineModel<string>();
</script>

<template>
  <div class="contain-tags">
    <Password v-model="model" class="w-full" placeholder="Значение" />
  </div>
</template>

<style scoped></style>
