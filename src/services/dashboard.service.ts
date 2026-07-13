import { DashboardRepository } from "../repositories/dashboard.repository";
import { transformActivity } from "../transformers/dashboard/activity.transform";
import { transformCategories } from "../transformers/dashboard/category.transform";
import { transformKPIs } from "../transformers/dashboard/kpi.transform";
import { transformSales } from "../transformers/dashboard/sales.transform";
import { transformTopProducts } from "../transformers/dashboard/TopProducts.transform";


export class DashboardService {

    static async getSummary() {

        const {

            users,

            carts,

            products

        } = await DashboardRepository.getData();

        return {
            kpis: transformKPIs(users, products, carts),

            sales: transformSales(carts),

            categorySales: transformCategories(products),

            activity: transformActivity(users),
            
            topProducts: transformTopProducts(products, carts),

            users,
            carts,
            products,
        };
    }

}