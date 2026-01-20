const buildQueryParams = (searchParams, params, prefix = '') => {
  if (!params) return;

  if (Array.isArray(params)) {
    params.forEach((value, index) => {
      const key = `${prefix}[${index}]`;
      buildQueryParams(searchParams, value, key);
    });
    return;
  }

  if (typeof params === 'object') {
    Object.entries(params).forEach(([key, value]) => {
      const fullKey = prefix ? `${prefix}[${key}]` : key;
      buildQueryParams(searchParams, value, fullKey);
    });
    return;
  }

  searchParams.append(prefix, String(params));
};

export const request = async (path, params = {}, headers = {}) => {
  const baseUrl = process.env.NEXT_PUBLIC_STRAPI_API_URL;

  if (!baseUrl) {
    throw new Error('Missing NEXT_PUBLIC_STRAPI_API_URL');
  }

  const url = new URL(`/api/${path}`, baseUrl);
  const searchParams = new URLSearchParams();
  buildQueryParams(searchParams, params);
  url.search = searchParams.toString();

  try {
    const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
    const response = await fetch(url.toString(), {
      headers: {
        ...headers,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Strapi REST error ${response.status}: ${errorText}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error('Strapi REST request error:', error);
    throw new Error(`Strapi REST request error ${error}`);
  }
};
