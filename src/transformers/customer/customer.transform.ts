import type { Customer } from "../../types/customer";
import type { User } from "../../types/dashboard";

const STATUS = ["Active", "Premium", "Inactive"] as const;

export function transformCustomers(users: User[]): Customer[] {

  return users.map((user) => {

    const orders = (user.id * 7) % 25 + 1;

    const totalSpent = Number(
      (orders * (120 + (user.id % 8) * 35)).toFixed(2)
    );

    const status = STATUS[user.id % STATUS.length];

    const purchaseDate = new Date();

    purchaseDate.setDate(
      purchaseDate.getDate() - (user.id % 30)
    );
      const averageOrder = Number(
    (totalSpent / orders).toFixed(2)
  );
  
    return {
      id: user.id,

      name: `${user.firstName} ${user.lastName}`,

      email: user.email,

      avatar: user.image,

      company: user.company.name,

      city: user.address.city,

      country: user.address.country,

      phone: user.phone,

      age: user.age,

      orders,

      totalSpent,

      averageOrder,

      status,

      lastPurchase: purchaseDate.toISOString(),
    };
  });
}