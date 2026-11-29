import type {Trends} from '@xdevplatform/xdk';
import {initializeApp} from 'firebase-admin/app';
import {getFirestore, FieldValue} from 'firebase-admin/firestore';

// Initialize Firebase Admin SDK
// This only needs to be called once
initializeApp();

const db = getFirestore();

/**
 * Saves fetched trends to Cloud Firestore.
 *
 * @param woeid - The Where On Earth ID for the location
 * @param trends - The JSON data retrieved from the X API
 */
export async function saveTrends(
  woeid: number,
  trends: Trends.GetByWoeidResponse,
): Promise<string> {
  try {
    const docRef = await db.collection('trends_history').add({
      woeid,
      trends,
      createdAt: FieldValue.serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving to Firestore:', error);
    throw error;
  }
}
