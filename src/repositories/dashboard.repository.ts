import { DummyJsonApi } from "../api/dummyjson.api";

export class DashboardRepository {

    static async getData() {

        const [

            users,

            products,

            carts

        ] = await Promise.all([

            DummyJsonApi.getUsers(),

            DummyJsonApi.getProducts(),

            DummyJsonApi.getCarts()

        ]);

        return {

            users: users.data.users,

            products: products.data.products,

            carts: carts.data.carts

        };

    }

}