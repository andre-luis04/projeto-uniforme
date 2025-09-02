
import { DataSource } from "typeorm";
import { ClientEntity } from "../modules/Mclient/entities/clientEntity";
import { OrderEntity } from "../modules/order/entities/orderEntity";
import { ProductEntity } from "../modules/product/entities/productEntity";
import { SizeEntity } from "../modules/size/entities/sizeEntity";
import { OrderProductEntity } from "../modules/order_product/entities/orderProductEntity";
import { VariantsEntity } from "../modules/variants/entities/VariantsEntity";
import { ColorEntity } from "../modules/Mcolor/entities/colorEntity";
import { CartItemEntity } from "../modules/cart_item/entities/CartItemEntity";
import { CartEntity } from "../modules/Mcart/entities/cartEntity";
import {db_database, db_host, db_password, db_username} from './constants'


export const AppDataSource = new DataSource({
    type: "postgres",
    database: db_database,
    host: db_host,
    username: db_username,
    password: db_password,
    entities: [ClientEntity, OrderEntity,OrderProductEntity, ProductEntity, VariantsEntity, SizeEntity, ColorEntity, CartItemEntity, CartEntity],
    synchronize: true,
})