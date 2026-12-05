import api from 'flavours/glitch/api';
import { getAccessToken, standalone } from 'flavours/glitch/initial_state';

export async function logOut() {
  if (standalone) {
    const token = getAccessToken();
    const clientId = localStorage.getItem('client_id');
    const clientSecret = localStorage.getItem('client_secret');

    if (token && clientId) {
      await api(false).post(
        '/oauth/revoke',
        new URLSearchParams({
          token,
          client_id: clientId,
          ...(clientSecret ? { client_secret: clientSecret } : {}),
        }),
      );
    }

    const settings = localStorage.getItem('mastodon-settings');
    localStorage.clear();
    if (settings !== null) {
      localStorage.setItem('mastodon-settings', settings);
    }

    setTimeout(() => {
      location.replace(location.pathname);
    }, 100);
  } else {
    try {
      const response = await api(false).delete<{ redirect_to?: string }>(
        '/auth/sign_out',
        { headers: { Accept: 'application/json' }, withCredentials: true },
      );

      if (response.status === 200 && response.data.redirect_to)
        window.location.href = response.data.redirect_to;
      else
        console.error(
          'Failed to log out, got an unexpected non-redirect response from the server',
          response,
        );
    } catch (error) {
      console.error('Failed to log out, response was an error', error);
    }
  }
}
