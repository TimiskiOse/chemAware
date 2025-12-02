import { Client, Account, Databases, Storage, ID } from 'appwrite';

// 1. Initialize the Client
const client = new Client();

// 2. Set the Environment Variables
// logic: try Vite prefix, fallback to CRA prefix
const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT;
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID;

client
    .setEndpoint(endpoint)
    .setProject(projectId);

// 3. Export the services
export const account = new Account(client);
export const databases = new Databases(client); // Added Databases service
export const storage = new Storage(client);
export { ID }; // Export ID class so you can use ID.unique() in your logic

// 4. Export Configuration Constants (Environment Variables)
export const BUCKET_ID = import.meta.env.VITE_APPWRITE_BUCKET_ID;
export const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
export const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;
export const POSTS_COLLECTION_ID = import.meta.env.VITE_APPWRITE_POSTS_COLLECTION_ID;

export default client;