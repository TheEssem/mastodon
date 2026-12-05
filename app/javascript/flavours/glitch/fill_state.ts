import { apiRequestGet } from 'flavours/glitch/api';
import { apiGetAnnualReportState } from 'flavours/glitch/api/annual_report';
import { apiGetInstance } from 'flavours/glitch/api/instance';
import type { ApiAccountJSON } from 'flavours/glitch/api_types/accounts';

import * as initial from './initial_state';

export async function fillState() {
  const element = document.getElementById('initial-state');
  if (!initial.initialState || !element) return;

  const domainStorage = localStorage.getItem('domain');
  const domain = initial.initialState.meta.domain;
  if (!domainStorage && domain) {
    localStorage.setItem('domain', domain);
  }

  const webSettings = localStorage.getItem('web_settings');
  if (webSettings) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    initial.initialState.settings = JSON.parse(webSettings);
  }

  const token = localStorage.getItem('access_token');
  if (token) {
    initial.initialState.meta.access_token = token;
    const credentials = await apiRequestGet<
      ApiAccountJSON & {
        role: initial.InitialState['role'];
        source: {
          language: string;
          privacy: string;
          quote_policy: string;
          sensitive: boolean;
        };
      }
    >('v1/accounts/verify_credentials');
    const { role, source, ...account } = credentials;

    initial.initialState.meta.me = account.id;
    initial.initialState.role = role;

    initial.initialState.compose.me = account.id;
    initial.initialState.compose.default_privacy = source.privacy;
    initial.initialState.compose.default_quote_policy = source.quote_policy;
    initial.initialState.compose.default_sensitive = source.sensitive;

    if (source.language) {
      initial.initialState.compose.default_language = source.language;
    }

    initial.initialState.accounts[account.id] = account;

    const localSettingsJSON = localStorage.getItem('mastodon-settings');
    if (localSettingsJSON) {
      const localSettings = JSON.parse(localSettingsJSON) as {
        advanced_layout?: boolean;
      };
      initial.initialState.meta.advanced_layout = localSettings.advanced_layout;
      document.head.insertAdjacentHTML(
        'beforeend',
        `<meta content="${location.pathname}" name="initialPath" />`,
      );
    }
  }

  const instance = await apiGetInstance();

  initial.initialState.meta.streaming_api_base_url =
    instance.configuration.urls.streaming;
  if (instance.configuration.urls.status) {
    initial.initialState.meta.status_page_url =
      instance.configuration.urls.status;
  }

  initial.initialState.meta.title = instance.title;
  if (instance.contact.account) {
    initial.initialState.meta.admin = instance.contact.account.id;
  }

  if (instance.configuration.urls.terms_of_service) {
    initial.initialState.meta.terms_of_service_enabled = true;
  }

  if (instance.wrapstodon !== null) {
    try {
      const state = await apiGetAnnualReportState(instance.wrapstodon);
      initial.initialState.meta.wrapstodon = {
        year: instance.wrapstodon,
        state: state.state,
      };
    } catch (error) {
      console.error('Failed to get Wrapstodon state', error);
    }
  }

  const timelineAccess = instance.configuration.timelines_access;
  initial.initialState.meta.local_live_feed_access = timelineAccess.live_feeds
    .local as 'public' | 'authenticated' | 'disabled';
  initial.initialState.meta.bubble_live_feed_access = timelineAccess.live_feeds
    .bubble as 'public' | 'authenticated' | 'disabled';
  initial.initialState.meta.remote_live_feed_access = timelineAccess.live_feeds
    .remote as 'public' | 'authenticated' | 'disabled';
  initial.initialState.meta.local_topic_feed_access = timelineAccess
    .hashtag_feeds.local as 'public' | 'authenticated';
  initial.initialState.meta.bubble_topic_feed_access = timelineAccess
    .hashtag_feeds.bubble as 'public' | 'authenticated' | 'disabled';
  initial.initialState.meta.remote_topic_feed_access = timelineAccess
    .hashtag_feeds.remote as 'public' | 'authenticated' | 'disabled';

  initial.initialState.poll_limits = {
    max_options: instance.configuration.polls.max_options,
    max_option_chars: instance.configuration.polls.max_characters_per_option,
    min_expiration: instance.configuration.polls.min_expiration,
    max_expiration: instance.configuration.polls.max_expiration,
  };

  element.textContent = JSON.stringify(initial.initialState);

  initial.loadMetaState();
}
