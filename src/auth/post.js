import {
  databases,
  DATABASE_ID,
  POSTS_COLLECTION_ID,
  BUCKET_ID,
  storage,
  ID,
} from "../utils/appwrite";
import { Query } from "appwrite";

export const toggleLikePost = async (postId, userId, currentLikes) => {
  try {
    let newLikes = [...currentLikes];
    if (newLikes.includes(userId)) {
      newLikes = newLikes.filter((id) => id !== userId); // Unlike
    } else {
      newLikes.push(userId); // Like
    }

    // Update database
    await databases.updateDocument(DATABASE_ID, POSTS_COLLECTION_ID, postId, {
      likes: newLikes,
    });

    return newLikes;
  } catch (error) {
    console.error(error);
    return currentLikes;
  }
};

export const addCommentToPost = async (postId, user, text, currentComments) => {
  try {
    const newComment = {
      comment_id: ID.unique(),
      content: text,
      author_name: user.name,
      post_id: postId,
    };
    const newComments = [...(currentComments || []), newComment];

    // Update post with new comment array
    await databases.updateDocument(DATABASE_ID, POSTS_COLLECTION_ID, postId, {
      comments: newComments,
    });

    return newComments;
  } catch (error) {
    console.log(error);
    return currentComments;
  }
};

export const getPosts = async () => {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      POSTS_COLLECTION_ID,
      [Query.orderDesc("$createdAt")]
    );
    return response.documents;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const createPost = async (user, content, imageFile) => {
  try {
    let imageUrl = null;

    // 1. Upload file to Appwrite Storage
    if (imageFile) {
      const uploaded = await storage.createFile(
        BUCKET_ID,
        ID.unique(),
        imageFile
      );

      // 2. Generate a public preview URL
      imageUrl = storage.getFileView(BUCKET_ID, uploaded.$id);
    }

    // 3. Save post to database
    await databases.createDocument(
      DATABASE_ID,
      POSTS_COLLECTION_ID,
      ID.unique(),
      {
        content,
        image_url: imageUrl,
        author_id: user.id,
        author_name: user.name,
        author_avatar: user.avatar,
      }
    );

    return { success: true };
  } catch (error) {
    console.log(error);
    return { success: false, error: error.message };
  }
};
