import { 
  collection, 
  doc, 
  addDoc, 
  getDocs, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy,
  serverTimestamp 
} from "firebase/firestore";
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject 
} from "firebase/storage";
import { db, storage } from "./firebase";

const COLLECTION_NAME = "news";

/**
 * Upload an image to Firebase Storage
 * @param {File} file 
 * @returns {Promise<string>} The download URL
 */
export async function uploadImage(file) {
  if (!file) return "";
  try {
    const fileExtension = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExtension}`;
    const storageRef = ref(storage, `news/${fileName}`);
    
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
  } catch (error) {
    console.error("Error uploading image:", error);
    throw new Error("Gagal mengunggah gambar. Pastikan Firebase Storage sudah diaktifkan.", { cause: error });
  }
}

/**
 * Delete an image from Firebase Storage using its download URL
 * @param {string} url 
 * @returns {Promise<void>}
 */
export async function deleteImage(url) {
  if (!url || !url.includes("firebasestorage.googleapis.com")) return;
  try {
    const imageRef = ref(storage, url);
    await deleteObject(imageRef);
  } catch (error) {
    console.warn("Failed to delete image file from Storage:", error);
  }
}

/**
 * Get all news articles ordered by creation time descending
 * @returns {Promise<Array>}
 */
export async function getAllNews() {
  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      // Handle timestamp safety
      createdAt: doc.data().createdAt?.toDate ? doc.data().createdAt.toDate() : new Date(doc.data().createdAt || Date.now())
    }));
  } catch (error) {
    console.error("Error getting all news:", error);
    throw error;
  }
}

/**
 * Get a single news article by ID
 * @param {string} id 
 * @returns {Promise<Object>}
 */
export async function getNewsById(id) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt || Date.now())
      };
    } else {
      throw new Error("Berita tidak ditemukan.");
    }
  } catch (error) {
    console.error("Error getting news by ID:", error);
    throw error;
  }
}

/**
 * Create a new news article
 * @param {Object} newsData 
 * @param {string} newsData.title
 * @param {string} newsData.content
 * @param {string} newsData.imageUrl
 * @param {string} newsData.author
 * @returns {Promise<string>} The created document ID
 */
export async function createNews(newsData) {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      title: newsData.title,
      content: newsData.content,
      imageUrl: newsData.imageUrl || "",
      author: newsData.author || "Admin",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error creating news:", error);
    throw error;
  }
}

/**
 * Update an existing news article
 * @param {string} id 
 * @param {Object} newsData 
 * @returns {Promise<void>}
 */
export async function updateNews(id, newsData) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, {
      title: newsData.title,
      content: newsData.content,
      imageUrl: newsData.imageUrl,
      author: newsData.author || "Admin",
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Error updating news:", error);
    throw error;
  }
}

/**
 * Delete a news article (and optionally its associated image)
 * @param {string} id 
 * @param {string} imageUrl 
 * @returns {Promise<void>}
 */
export async function deleteNews(id, imageUrl) {
  try {
    // Delete document first
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
    
    // Attempt to delete image from storage if it exists there
    if (imageUrl) {
      await deleteImage(imageUrl);
    }
  } catch (error) {
    console.error("Error deleting news:", error);
    throw error;
  }
}
