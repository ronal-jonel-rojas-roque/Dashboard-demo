import { CustomerRepository } from "../repositories/customer.repository";
import { transformCustomers } from "../transformers/customer/customer.transform";

export class CustomerService {
  static async getCustomers() {
    const users = await CustomerRepository.getCustomers();

    return transformCustomers(users);
  }
}