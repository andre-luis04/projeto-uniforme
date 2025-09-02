import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { VariantsEntity } from "../../variants/entities/VariantsEntity";

@Entity({name: 'size'})

export class SizeEntity {

    @PrimaryGeneratedColumn ('uuid')
    id! : string;
    @Column() 
    size : string;

    @OneToMany(() => VariantsEntity, (variants) => variants.size)
    variants : VariantsEntity[];

}