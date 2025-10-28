import conf from '../conf/conf.js';
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
    }

    async createAccount({email, password, name}) {
        try {
            const user = await this.account.create(ID.unique(), email, password, name);
            if (user) return this.login({email, password});
            return user;
        } catch (error) {
            throw error;
        }
    }

    async login({email, password}) {
        try {
            await this.account.createEmailSession(email, password);
            return await this.getCurrentUser();
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            if (error.code === 401) {
                await this.account.createAnonymousSession();
                return await this.account.get();
            }
            console.error("getCurrentUser error:", error);
            return null;
        }
    }

    async logout() {
        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.log("logout error:", error);
        }
    }
}

const authService = new AuthService();
export default authService;
