
import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { apiBaseUrl } from "../../../environments/environment.dev";
import { User } from "../../models/user/user.modal";

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private httpClient = inject(HttpClient);

    private baseUrl = apiBaseUrl;

    // Register user through Django
    create(req: User) {
        return this.httpClient.post(
            `${this.baseUrl}auth/register/`,
            {
                name: req.name,
                email: req.email,
                password: req.password,
                roleId: req.roleId,
                contactNumber: req.contactNumber,
                dateOfBirth: req.dateOfBirth.substring(0, 10),
                securityQuestion: req.securityQuestion,
                securityAnswer: req.securityAnswer,
                image: req.image
            }
        );
    }

    // Get user by ID
    getById(_id?: number) {
        return this.httpClient.get<User>(
            `${this.baseUrl}users/me/`
        );
    }

    // Delete user by ID
    delete(_id?: number) {
        return this.httpClient.delete(
            `${this.baseUrl}users/me/`
        );
    }
}
