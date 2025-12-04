import {
  account,
  databases,
  storage,
  ID,
  DATABASE_ID,
  COLLECTION_ID,
  BUCKET_ID,
} from "../utils/appwrite";
import { Query } from "appwrite";

export const signUpUser = async (formData) => {
  try {
    // 1. CREATE AUTH USER (email + password + name)
    const newUser = await account.create(
      ID.unique(),
      formData.email,
      formData.password,
      formData.name
    );

    const authId = newUser.$id;
    // Create session immediately after signup
    await account.createEmailPasswordSession(formData.email, formData.password);

    // 2. UPLOAD AVATAR (If exists)
    let avatarUrl = null;

    // Debugging: Check if we actually received a file
    if (formData.avatar) {
      console.log("Attempting to upload avatar:", formData.avatar);

      try {
        const uploaded = await storage.createFile(
          BUCKET_ID, // Imported from config
          ID.unique(), // Generate unique ID for file
          formData.avatar // Make sure this is a File object, not a string URL!
        );

        console.log("Upload successful:", uploaded);

        // Generate view URL (Ensure your bucket permissions are set to public 'read')
        avatarUrl = storage.getFileView(BUCKET_ID, uploaded.$id);
      } catch (uploadError) {
        // This log will tell you if it's a permission issue (401) or file issue
        console.error(
          "Avatar upload failed (check Bucket Permissions):",
          uploadError
        );
        // We continue execution so the user is still created, just without an image
      }
    } else {
      console.log("No avatar file provided in formData");
    }

    // 3. INSERT INTO APPWRITE DATABASE
    await databases.createDocument(
      DATABASE_ID, // Imported from config
      COLLECTION_ID, // Imported from config (e.g., "users")
      ID.unique(), // Document ID
      {
        auth_id: authId,
        name: formData.name,
        email: formData.email,
        avatar: avatarUrl,
      }
    );
    // 4. RETURN DATA FOR UI
    return {
      success: true,
      user: {
        id: authId,
        name: formData.name,
        email: formData.email,
        avatar: avatarUrl,
      },
    };
  } catch (err) {
    console.error("Appwrite Signup Error:", err);
    return {
      success: false,
      error: err.message || "Signup failed",
    };
  }
};

export const signInUser = async (formData) => {
  try {
    // 1. Create Session
    await account.createEmailPasswordSession(formData.email, formData.password);

    // 2. Fetch Account Details
    const accountDetails = await account.get();

    // 3. Find User in DB to get Avatar
    // Requires INDEX on 'auth_id'
    const userDocs = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal("auth_id", accountDetails.$id),
    ]);

    const userDoc = userDocs.documents[0];
    return {
      success: true,
      user: {
        id: accountDetails.$id,
        name: userDoc?.name || accountDetails.name,
        email: accountDetails.email,
        avatar: userDoc?.avatar || null,
      },
    };
  } catch (error) {
    console.error("Login Error:", error);
    return { success: false, error: error.message };
  }
};

export const logoutUser = async () => {
  try {
    await account.deleteSession("current");
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getCurrentUser = async () => {
  try {
    const accountDetails = await account.get();

    const userDocs = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal("auth_id", accountDetails.$id),
    ]);

    const userDoc = userDocs.documents[0];

    return {
      id: accountDetails.$id,
      name: userDoc?.name || accountDetails.name,
      email: accountDetails.email,
      avatar: userDoc?.avatar || null,
    };
  } catch (error) {
    console.error("Get Current User Error:", error);
    return null; 
  }
};


