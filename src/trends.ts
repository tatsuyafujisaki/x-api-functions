import {Client, type Trends} from '@xdevplatform/xdk';

/**
 * Reads trends from X API v2 using the official XDK.
 *
 * @param woeid - The Where On Earth ID for the location (1 for Worldwide)
 */
export async function readTrends(
  woeid: number,
): Promise<Trends.GetByWoeidResponse> {
  const bearerToken = process.env['BEARER_TOKEN'];

  if (!bearerToken) {
    throw new Error('BEARER_TOKEN is not set in environment variables.');
  }

  const client = new Client({bearerToken});

  return client.trends.getByWoeid(woeid, {maxTrends: 10});
}
