import api from 'flavours/glitch/api';
import { getBaseURL } from 'flavours/glitch/initial_state';

export async function authorize() {
  const app = await api(false).post<{
    client_id: string;
    client_secret: string;
  }>('/api/v1/apps', {
    client_name: 'Web (old, 4.x)',
    redirect_uris: document.location.origin,
    scopes: 'read write follow push',
  });

  localStorage.setItem('client_id', app.data.client_id);
  localStorage.setItem('client_secret', app.data.client_secret);
  document.location.href = `${getBaseURL()}/oauth/authorize?response_type=code&client_id=${app.data.client_id}&redirect_uri=${document.location.origin}&scope=read+write+follow+push`;
}

async function getToken(code: string) {
  const clientId = localStorage.getItem(`client_id`);
  const clientSecret = localStorage.getItem(`client_secret`);

  const app = await api(false).post<{ access_token: string }>('/oauth/token', {
    grant_type: 'authorization_code',
    code,
    client_id: clientId,
    client_secret: clientSecret,
    scope: 'read write follow push',
    redirect_uri: document.location.origin,
  });

  if (app.data.access_token) {
    localStorage.setItem(`access_token`, app.data.access_token);
  }
}

export async function loadAuth() {
  const accessToken = localStorage.getItem(`access_token`);

  if (!accessToken) {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    if (code) {
      try {
        await getToken(code);
      } catch (error) {
        console.error('Failed to get access token', error);
      }
    }
  }
}
