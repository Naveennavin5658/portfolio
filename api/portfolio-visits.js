export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: 'Method not allowed' });
  }

  const accessToken = process.env.VERCEL_ACCESS_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;
  if (!accessToken || !projectId) {
    return response.status(503).json({ error: 'Visit count is not configured' });
  }

  const query = new URLSearchParams({ projectId: projectId });
  if (process.env.VERCEL_TEAM_ID) {
    query.set('teamId', process.env.VERCEL_TEAM_ID);
  }

  try {
    const analyticsResponse = await fetch(
      'https://api.vercel.com/v1/query/web-analytics/visits/count?' + query.toString(),
      { headers: { Authorization: 'Bearer ' + accessToken } }
    );

    if (!analyticsResponse.ok) {
      console.error('Vercel Analytics count request failed:', analyticsResponse.status);
      return response.status(502).json({ error: 'Visit count is unavailable' });
    }

    const result = await analyticsResponse.json();
    const pageViews = result && result.data && result.data.pageviews;
    if (!Number.isFinite(pageViews) || pageViews < 0) {
      return response.status(502).json({ error: 'Visit count is unavailable' });
    }

    response.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
    return response.status(200).json({ pageViews: pageViews });
  } catch (error) {
    console.error('Vercel Analytics count request failed:', error);
    return response.status(502).json({ error: 'Visit count is unavailable' });
  }
}
