import { Entity, Column, PrimaryGeneratedColumn, OneToMany  } from 'typeorm'
import { Task } from "./Task.js";

@Entity()
export class User {

    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ unique:true })
    email!: string;

    @Column()
    name!: string;

    @OneToMany(() => Task, task => task.user)
    tasks!: Task[];
}