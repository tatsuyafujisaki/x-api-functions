import type { Trends } from "@xdevplatform/xdk";
import { onRequest } from "firebase-functions/https";
import * as logger from "firebase-functions/logger";
import { setGlobalOptions } from "firebase-functions/options";
import { saveTrends } from "./database.ts";
import { bearerToken, readTrends } from "./trends.ts";

setGlobalOptions({ region: "asia-northeast1" });

/**
 * Cloud Function to fetch X (Twitter) trends.
 *
 * Usage:
 * https://asia-northeast1-<project-id>.cloudfunctions.net/getTrends?woeid=1
 */
export const getTrends = onRequest(
	{ cors: true, secrets: [bearerToken] },
	async (request, response) => {
		const woeid = Number(request.query.woeid ?? 1);

		if (!Number.isInteger(woeid) || woeid <= 0) {
			response.status(400).send("Invalid WOEID provided.");
			return;
		}

		logger.info(`Fetching trends for WOEID: ${woeid}`);
		let trendsResponse: Trends.GetByWoeidResponse;
		try {
			trendsResponse = await readTrends(woeid);
		} catch (error) {
			logger.error("Error fetching trends", error);
			response
				.status(500)
				.send("Failed to fetch trends. Ensure BEARER_TOKEN is configured.");
			return;
		}

		try {
			const docId = await saveTrends(woeid, trendsResponse);
			logger.info(
				`Successfully saved trends to Firestore with doc ID: ${docId}`,
			);
		} catch (error) {
			// A failed save is logged but doesn't fail the request.
			logger.error("Failed to save to Firestore", error);
		}

		response.json(trendsResponse);
	},
);
