import {onRequest} from 'firebase-functions/https';
import * as logger from 'firebase-functions/logger';
import {setGlobalOptions} from 'firebase-functions/options';
import {bearerToken, readTrends} from './trends.ts';
import {saveTrends} from './database.ts';

setGlobalOptions({region: 'asia-northeast1'});

/**
 * Cloud Function to fetch X (Twitter) trends.
 *
 * Usage:
 * https://asia-northeast1-<project-id>.cloudfunctions.net/getTrends?woeid=1
 */
export const getTrends = onRequest(
  {cors: true, secrets: [bearerToken]},
  async (request, response) => {
    const woeid = Number(request.query['woeid'] ?? 1);

    if (!Number.isInteger(woeid) || woeid <= 0) {
      response.status(400).send('Invalid WOEID provided.');
      return;
    }

    try {
      logger.info(`Fetching trends for WOEID: ${woeid}`);
      const trendsResponse = await readTrends(woeid);

      try {
        const docId = await saveTrends(woeid, trendsResponse);
        logger.info(
          `Successfully saved trends to Firestore with doc ID: ${docId}`,
        );
      } catch (dbError) {
        // We log the error but don't fail the entire request if DB save fails
        logger.error('Failed to save to Firestore', {error: dbError});
      }

      response.json(trendsResponse);
    } catch (error) {
      logger.error('Error fetching trends', {
        error: error instanceof Error ? error.message : error,
      });
      response
        .status(500)
        .send('Failed to fetch trends. Ensure BEARER_TOKEN is configured.');
    }
  },
);
