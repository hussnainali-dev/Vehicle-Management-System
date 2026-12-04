import { User } from "./user.modal";

export interface Role {
    id: number;
    name: string;
    rank: number;
    users?: User[];
} 