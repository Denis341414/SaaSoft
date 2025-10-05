<script setup lang="ts">
import { InputTags } from "./components/tags";
import { InputLogins } from "./components/logins";
import { InputPasswords } from "./components/passwords";
import { InputRecors } from "./components/records";
import { Button, Toast } from "primevue";
import { useToast } from "primevue/usetoast";
import { onMounted } from "vue";
import Quest from "./assets/quest.vue";
import Basket from "./assets/basket.vue";

import { storeToRefs } from "pinia";
import { useDefaultStore } from "./store/defaultStore";
import { validateData } from "./components/utils/validateData";

const defaultStore = useDefaultStore();
const { accounts } = storeToRefs(useDefaultStore());
const toast = useToast();

onMounted(() => {
  accounts.value = JSON.parse(localStorage.getItem("accounts") as string);
});

const onSaveAccounts = () => {
  if (validateData(accounts.value)) {
    toast.add({
      severity: "success",
      summary: "Выполнено",
      life: 3000,
    });
    localStorage.setItem("accounts", JSON.stringify(accounts.value));
  } else {
    toast.add({
      severity: "error",
      summary: "Ошибка",
      detail: "Некорректно введены логин или пароль ",
      life: 3000,
    });
  }
};
</script>

<template>
  <div class="layout flex flex-col gap-4 !p-8 w-full h-[100vh]">
    <h1 class="title flex gap-4 text-3xl">
      <p>Учетные записи</p>
      <Button
        class="w-10 h-10 text-center !bg-white !text-gray-600 !text-2xl"
        @click="defaultStore.addingAccount()"
        >+</Button
      >
    </h1>

    <div
      class="warning flex items-center gap-2 bg-gray-200 w-max rounded-2xl !px-2 !py-1"
    >
      <Quest />

      <p>
        Для указания нескольких меток для одной пары логин/пароль используйте
        разделитель
      </p>
    </div>

    <div class="header-suptext flex">
      <h3 class="suptext w-52">Метки</h3>
      <h3 class="suptext w-52">Тип записи</h3>
      <h3 class="suptext w-52">Логин</h3>
      <h3 class="suptext w-52">Пароль</h3>
    </div>

    <Toast />

    <div
      class="wrapper flex flex-col gap-4 w-[70vw] max-h-[60vh] overflow-y-scroll"
      v-if="accounts.length"
    >
      <div
        class="contain-inputs flex gap-4"
        v-for="el in accounts"
        :key="el.id"
      >
        <InputTags v-model="el.tag.text" />
        <InputRecors v-model="el.record" />
        <InputLogins v-model="el.login" />
        <InputPasswords v-model="el.password" />
        <Basket @click="defaultStore.deleteAccount(el.id)" />
      </div>
    </div>

    <div class="wrapper" v-else>Аккаунты не найдены</div>

    <div class="buttons flex gap-4 !mt-4">
      <Button @click="onSaveAccounts">Сохранить</Button>
    </div>
  </div>
</template>

<style scoped></style>
