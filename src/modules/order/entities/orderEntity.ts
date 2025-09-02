import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { UUID } from "typeorm/driver/mongodb/bson.typings";
import { ClientEntity } from "../../Mclient/entities/clientEntity";
import { ProductEntity } from "../../product/entities/productEntity";
import { OrderProductEntity } from "../../order_product/entities/orderProductEntity";


@Entity({name: 'order'})
export class OrderEntity {

    @PrimaryGeneratedColumn('uuid')
    id! : string
    @Column()
    total_price: number
    @Column()
    date_hour: Date
    @ManyToOne(() => ClientEntity, (client) => client.orders)
    client : ClientEntity

    @OneToMany (() => OrderProductEntity, (orderProduct) => orderProduct.order)
    orderProduct : OrderProductEntity;

    
}