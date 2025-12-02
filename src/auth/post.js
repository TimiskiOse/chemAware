import {
  databases,
  DATABASE_ID,
  POSTS_COLLECTION_ID,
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
      id: ID.unique(),
      text,
      author_name: user.name,
      created_at: new Date().toISOString(),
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
        if (imageFile) {
            // In a real app, upload to storage here
            imageUrl = URL.createObjectURL(imageFile); // Using blob for local preview
        }

        await databases.createDocument(DATABASE_ID, POSTS_COLLECTION_ID, ID.unique(), {
            content,
            image_url: imageUrl,
            author_id: user.id,
            author_name: user.name,
            author_avatar: user.avatar
        });
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
};