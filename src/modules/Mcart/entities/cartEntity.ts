import { Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { ClientEntity } from "../../Mclient/entities/clientEntity";
import { CartItemEntity } from "../../cart_item/entities/CartItemEntity";

@Entity({name : 'cart'})
export class CartEntity{

    @PrimaryGeneratedColumn('uuid', {name : 'cart_id'})
    id : string;

    @OneToOne(() => ClientEntity, (client) => client.cart)
    @JoinColumn()
    client : ClientEntity;

    @OneToOne(() => CartItemEntity, (cartItem) => cartItem.cart)
    @JoinColumn()
    cartItem : CartItemEntity;
}