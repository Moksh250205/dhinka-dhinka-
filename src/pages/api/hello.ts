import type { APIRoute } from 'astro';
import homePage from '../../data/homePage.json';
import type { HelloApiResponse } from '../../types/demo';

const defaultName = homePage.apiDemo.form.defaultName;

export const GET: APIRoute = ({ request }) => {
  const url = new URL(request.url);
  const name = url.searchParams.get('name') || defaultName;

  const payload: HelloApiResponse = {
    message: `Hello, ${name}!`,
    timestamp: new Date().toISOString(),
    method: request.method,
  };

  return new Response(
    JSON.stringify(payload),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );
};

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json();

  const payload: HelloApiResponse = {
    message: 'Data received!',
    method: request.method,
    received: body as unknown,
    timestamp: new Date().toISOString(),
  };

  return new Response(
    JSON.stringify(payload),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );
};
