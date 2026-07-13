import { api } from "./client";

export const DummyJsonApi = {

    getUsers() {
        return api.get("/users");
    },

    getProducts() {
        return api.get("/products?limit=100");
    },

    getCarts() {
        return api.get("/carts?limit=100");
    }

};