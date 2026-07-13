import type { Activity, User } from "../../types/dashboard";

export function transformActivity(users: User[]): Activity[] {
  const actionMap = [
    { text: "realizó una compra", type: "Compra" },
    { text: "actualizó su perfil", type: "Actualización" },
    { text: "registró un pedido", type: "Pedido" },
    { text: "agregó un producto al carrito", type: "Producto" },
    { text: "completó un pago", type: "Pago" },
  ];

  return users.slice(0, 8).map((user, index) => {
    const action = actionMap[index % actionMap.length];

    // entre hace 30 min y hace 8 horas
    const hours = index + 1;
    const date = new Date();

    date.setHours(date.getHours() - hours);

    return {
      id: user.id,
      type: action.type as Activity["type"],
      userName: `${user.firstName} ${user.lastName}`,
      action: action.text,
      createdAt: date.toISOString(),
    };
  });
}