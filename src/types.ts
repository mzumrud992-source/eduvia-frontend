export type Role = "student" | "teacher" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Teacher {
  _id: string;
  name: string;
  subject: string;
  university: string;
  degree: string;
  experience: string;
  price: number;
  city: string;
  lessonFormat: string;
  photo?: string;
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  approved: boolean;
  subject?: string;
  createdAt: string;
}

export interface MeResponse {
  _id: string;
  name: string;
  email: string;
  role: Role;
  photo?: string;
}

export interface TeacherContact {
  phone: string;
  email: string;
}