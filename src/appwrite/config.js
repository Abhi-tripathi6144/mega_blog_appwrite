import { Client, ID, Databases, Storage, Query } from "appwrite";
import conf from "../conf/conf";

export class Service {
  client = new Client();
  databases; // Renamed from tableDB for accuracy
  bucket;

  constructor() {
    this.client
      .setEndpoint(conf.appweiteUrl) // Note: "appweiteUrl" seems to have a typo, but I left it to match your conf file!
      .setProject(conf.appwriteProjectId);
      
    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      
      // Changed createRow to createDocument and using positional arguments
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appweiteCollectionId,
        slug, // Using slug as the unique documentId
        {
          title: title,
          content: content,
          featuredimage: featuredImage,
          status: status,
          userid: userId,
        }
      );
    } catch (error) {
      console.log("Appwrite Error :: createPost :: error", error);
    }
  }

  async updatePost(slug, { title, content, featuredImage, status }) {
    try {
      // Changed updateRow to updateDocument
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appweiteCollectionId,
        slug, // documentId
        {
          title: title,
          content: content,
          featuredimage: featuredImage,
          status: status,
        }
      );
    } catch (error) {
      console.log("Appwrite Error :: updatePost :: error", error);
    }
  }

  async deletePost(slug) {
    try {
      // Changed deleteRow to deleteDocument
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appweiteCollectionId,
        slug // documentId
      );
      return true;
    } catch (error) {
      console.log("Appwrite Error :: deletePost :: error", error);
      return false;
    }
  }

  async getPost(slug) {
    try {
      // Changed getRow to getDocument
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appweiteCollectionId,
        slug // documentId
      );
    } catch (error) {
      console.log("Appwrite Error :: getPost :: error", error);
    }
  }

  async getPosts(queries = [Query.equal("status", "active")]) {
    try {
      // Changed listRows to listDocuments
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appweiteCollectionId,
        queries
      );
    } catch (error) {
      console.log("Appwrite Error :: getPosts :: error", error);
    }
  }

  // --- File Upload Services ---

  async uploadFile(file) {
    try {
      // Switched to positional arguments
      return await this.bucket.createFile(
        conf.appweiteBucketId,
        ID.unique(),
        file
      );
    } catch (error) {
      console.log("Appwrite Error :: uploadFile :: error", error);
      return false;
    }
  }

  async deleteFile(fileId) {
    try {
      // Switched to positional arguments
      await this.bucket.deleteFile(
        conf.appweiteBucketId,
        fileId
      );
      return true;
    } catch (error) {
      console.log("Appwrite Error :: deleteFile :: error", error);
      return false;
    }
  }

  getFilePreview(fileId) {
    // Switched to positional arguments
    return this.bucket.getFileView(
      conf.appweiteBucketId,
      fileId
    );
  }
}

const service = new Service();
export default service;