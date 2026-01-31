import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from '../entities/User.js'
import { Task } from '../entities/Task.js'

function requiredEnv(name: string) : string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required env variable : ${name}`);
    }
    return value;
}

export const AppDataSource = new DataSource({
    type: 'mysql',
    host: requiredEnv('DB_HOST'),
    port: 3306,
    username: requiredEnv('DB_USER'),
    password: requiredEnv('DB_PASSWORD'),
    database: requiredEnv('DB_NAME'),
    entities: [User, Task],
    synchronize: false,
})