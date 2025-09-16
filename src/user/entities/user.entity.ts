import { Task } from 'src/task/entities/task.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';

 
@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;
 
  @Column()
  name: string;
 
  @Column({nullable:true})
  email:string;
 
  @Column()
  password:string;
 
  @OneToMany(() => Task, (tasks) => tasks.user)
  tasks: Task[];
}