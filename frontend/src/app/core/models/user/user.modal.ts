import { Advertisement } from "../pakclassified/advertisement.modal";

export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
    dateOfBirth: string;
    contactNumber: string;
    image: string;
    securityQuestion: string;
    securityAnswer: string;
    roleId: number;
    roleName?: string;
    advertisements?: Advertisement[];
} 