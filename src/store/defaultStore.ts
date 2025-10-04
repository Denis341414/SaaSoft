import { defineStore } from "pinia";
import { ref } from "vue";
import type { IAccount } from "../types";

export const useDefaultStore = defineStore("default", () => {
  let accounts = ref<IAccount[]>([
    {
      id: 1,
      tag: { text: "sdasd" },
      record: "Локальная",
      login: "Вулкан",
      password: "123456789",
    },
  ]);

  const deleteAccount = (id: number) => {
    accounts.value = accounts.value.filter((account: IAccount) => {
      if (account.id !== id) {
        return account;
      }
    });
  };

  const addingAccount = () => {
    accounts.value.push({
      id: new Date().getTime(),
      tag: { text: "" },
      record: "",
      login: "",
      password: "",
    });
  };

  return { accounts, deleteAccount, addingAccount };
});
