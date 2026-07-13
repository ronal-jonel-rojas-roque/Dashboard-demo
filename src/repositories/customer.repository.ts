import axios from "axios";

export class CustomerRepository {
  static async getCustomers() {
    const { data } = await axios.get("https://dummyjson.com/users?limit=100");

    return data.users;
  }
}