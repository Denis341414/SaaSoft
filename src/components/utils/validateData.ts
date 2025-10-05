import type { IAccount } from "../../types";

export function validateData(data: IAccount[]) {
  if (data.length) {
    for (let el of data) {
      if (el.login.length < 5 || el.password.length < 7) {
        return false;
      } else {
        return true;
      }
    }
  } else {
    return true;
  }
}
