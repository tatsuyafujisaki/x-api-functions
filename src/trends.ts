import { Client, type Trends } from "@xdevplatform/xdk";
import { defineSecret } from "firebase-functions/params";

export const bearerToken = defineSecret("BEARER_TOKEN");

/**
 * Reads trends from X API v2 using the official XDK.
 *
 * The calling function must bind {@link bearerToken} through its `secrets`
 * option.
 *
 * @param woeid - The Where On Earth ID for the location (1 for Worldwide)
 */
export async function readTrends(
	woeid: number,
): Promise<Trends.GetByWoeidResponse> {
	const client = new Client({ bearerToken: bearerToken.value() });

	return client.trends.getByWoeid(woeid, { maxTrends: 10 });
}
