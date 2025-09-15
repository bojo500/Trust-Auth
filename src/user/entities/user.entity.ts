import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { CoreEntity } from '../../core';

@Entity('users')
export class User  extends CoreEntity{
  @ApiProperty({
    description: 'The full name of the user',
    example: 'Mohamed Khaled',
  })
  @Column({ length: 100 })
  name: string;

  @ApiProperty({
    description: 'The email address of the user',
    example: 'mohamed@example.com',
  })
  @Column({ unique: true })
  email: string;

  @ApiProperty({
    description: 'The hashed password of the user',
    example: 'hashed_password_here',
  })
  @Column()
  password: string;

  @ApiProperty({
    description: 'The phone number of the user',
    example: '+201234567890',
  })
  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ default: false })
  isVerified: boolean;
}