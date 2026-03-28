import { Client, Account, ID } from "appwrite";
import conf from "../conf/conf";

export class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(conf.appweiteUrl) 
      .setProject(conf.appwriteProjectId);

    this.account = new Account(this.client);
  }

  async createAccount({ email, password, name }) {
    try {
      // This part was actually perfectly fine! Good job using ID.unique() and positional args here.
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );

      if (userAccount) {
        // Automatically log them in after creating the account
        return this.login({ email, password });
      }

      return userAccount;
    } catch (error) {
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      // FIX: Changed from createSession({email, password}) to createEmailPasswordSession(email, password)
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      // Good catch here checking for 401 (unauthorized/not logged in)
      if (error.code === 401) return null; 
      console.log("Appwrite Error :: getCurrentUser :: error", error);
    }
    return null;
  }

  async logout() {
    try {
      // FIX: Changed to deleteSession('current') to only log out of the current device. 
      // (You can change it back to deleteSessions() if you want a global logout)
      await this.account.deleteSession('current');
    } catch (error) {
      console.log("Appwrite error :: logout :: error", error);
    }
  }
}

export default new AuthService();