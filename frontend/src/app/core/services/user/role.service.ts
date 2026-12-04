import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { apiBaseUrl } from "../../../environments/environment.dev";
import { Role } from "../../models/user/role.modal";

@Injectable({
    providedIn: 'root'
})
export class RoleService {

    private httpClient = inject(HttpClient);
    private baseUrl = apiBaseUrl + 'roles/';

    getAll() {
        return this.httpClient.get<Role[]>(this.baseUrl);
    }

    getById(id: number) {
        return this.httpClient.get<Role>(`${this.baseUrl}${id}/`);
    }
}