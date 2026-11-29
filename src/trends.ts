import {Client, type Trends} from '@xdevplatform/xdk';

/**
 * Reads trends from X API v2 using the official XDK.
 *
 * @param woeid - The Where On Earth ID for the location (1 for Worldwide)
 */
export async function readTrends(woeid = 1): Promise<Trends.GetByWoeidResponse> {
  const bearerToken = process.env['BEARER_TOKEN'];

  if (!bearerToken) {
    throw new Error('BEARER_TOKEN is not set in environment variables.');
  }

  // Initialize the X API Client
  const client = new Client({bearerToken});

  console.log(`\n--- Fetching Trends for WOEID: ${woeid} ---`);

  // Fetch trends using the SDK
  return client.trends.getByWoeid(woeid, {
    maxTrends: 10, // Optional: limit the number of trends
  });
}
