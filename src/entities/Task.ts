import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { User } from './User.js'

@Entity()
export class Task {

    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    name!: string;

    @Column({ default: false })
    completed!: boolean;

    @ManyToOne(() => User, user=> user.tasks)
    user!: User;

}