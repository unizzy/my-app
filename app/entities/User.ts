import { 
    Entity, 
    PrimaryGeneratedColumn, 
    Column, 
    CreateDateColumn, 
    UpdateDateColumn,
    BeforeInsert,
    BeforeUpdate 
  } from 'typeorm';
  
  @Entity({ name: 'users' })
  export class User {
    @PrimaryGeneratedColumn()
    id!: number;
  
    @Column({ 
      type: 'varchar', 
      length: 255, 
      unique: true,
      nullable: false 
    })
    email!: string;
  
    @Column({ 
      type: 'varchar', 
      length: 255,
      nullable: false 
    })
    name!: string;
  
    @Column({ type: 'int', nullable: true })
    age?: number;
  
    @CreateDateColumn({ type: 'timestamp' })
    createdAt!: Date;
  
    @UpdateDateColumn({ type: 'timestamp' })
    updatedAt!: Date;
  
    // Validate before insert/update
    @BeforeInsert()
    @BeforeUpdate()
    validateEmail() {
      if (!this.email || this.email.trim() === '') {
        throw new Error('Email cannot be empty');
      }
      
      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.email)) {
        throw new Error('Invalid email format');
      }
    }
  }