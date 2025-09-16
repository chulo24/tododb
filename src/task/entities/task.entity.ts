import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from 'src/user/entities/user.entity';
 
@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;
 
  @Column()
  title: string;
 
  @Column({nullable:true})
  description:string;
 
  @Column()
  is_completed:boolean;

 //the relationship between tasks and users
  @ManyToOne(() => User, (user) => user.tasks)
  user: User;
}
