import type { ApiAnnualReportState } from './api/annual_report';
import type { ApiAccountJSON } from './api_types/accounts';

export type InitialStateLanguage = [
  code: string,
  name: string,
  localName: string,
];

interface InitialStateMeta {
  access_token: string;
  advanced_layout?: boolean;
  auto_play_gif: boolean;
  activity_api_enabled: boolean;
  admin: string;
  boost_modal?: boolean;
  quick_boosting?: boolean;
  favourite_modal?: boolean;
  crop_images: boolean;
  delete_modal?: boolean;
  missing_alt_text_modal?: boolean;
  disable_swiping?: boolean;
  disable_hover_cards?: boolean;
  disabled_account_id?: string;
  display_media: string;
  domain: string;
  expand_spoilers?: boolean;
  limited_federation_mode: boolean;
  locale: string;
  mascot: string | null;
  max_reactions: number;
  me?: string;
  moved_to_account_id?: string;
  owner?: string;
  profile_directory: boolean;
  registrations_open: boolean;
  reduce_motion: boolean;
  repository: string;
  search_enabled: boolean;
  trends_enabled: boolean;
  single_user_mode: boolean;
  source_url: string;
  streaming_api_base_url: string;
  local_live_feed_access: 'public' | 'authenticated' | 'disabled';
  bubble_live_feed_access: 'public' | 'authenticated' | 'disabled';
  remote_live_feed_access: 'public' | 'authenticated' | 'disabled';
  local_topic_feed_access: 'public' | 'authenticated';
  bubble_topic_feed_access: 'public' | 'authenticated' | 'disabled';
  remote_topic_feed_access: 'public' | 'authenticated' | 'disabled';
  title: string;
  custom_app_icon: string | null;
  show_trends: boolean;
  landing_page: 'about' | 'trends' | 'local_feed';
  use_blurhash: boolean;
  use_pending_items?: boolean;
  version: string;
  visible_reactions: number;
  sso_redirect: string;
  status_page_url: string;
  terms_of_service_enabled: boolean;
  emoji_style?: string;
  wrapstodon?: InitialStateWrapstodon | null;
  default_content_type: string;
  base_url?: string;
  standalone?: boolean;
}

interface IntialStateRole {
  id: string;
  name: string;
  permissions: string;
  color: string;
  highlighted: boolean;
  collection_limit: number;
}

interface PollLimits {
  max_options: number;
  max_option_chars: number;
  min_expiration: number;
  max_expiration: number;
}

interface InitialStateWrapstodon {
  year: number;
  state: ApiAnnualReportState;
}

interface InitialStateCompose {
  text: string;
  default_privacy?: string;
  default_sensitive?: boolean;
  default_language?: string;
  default_quote_policy?: string;
  me?: string;
}

export interface InitialState {
  accounts: Record<string, ApiAccountJSON>;
  languages: InitialStateLanguage[];
  compose: InitialStateCompose;
  critical_updates_pending?: boolean;
  meta: InitialStateMeta;
  role?: IntialStateRole;
  features: string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  local_settings: any;
  max_feed_hashtags: number;
  max_reactions: number;
  poll_limits: PollLimits;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  settings: any;
}

const element = document.getElementById('initial-state');
export const initialState: InitialState | undefined = element?.textContent
  ? (JSON.parse(element.textContent) as InitialState)
  : undefined;

const initialPath: string =
  document
    .querySelector('head meta[name=initialPath]')
    ?.getAttribute('content') ?? '';
export let hasMultiColumnPath: boolean =
  initialPath === '/' ||
  initialPath === '/getting-started' ||
  initialPath === '/home' ||
  initialPath.startsWith('/deck');

// Glitch-soc-specific “local settings”
if (initialState) {
  try {
    const initialStateString = localStorage.getItem('mastodon-settings');
    if (initialStateString) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      initialState.local_settings = JSON.parse(initialStateString);
    }
  } catch {
    initialState.local_settings = {};
  }
}

function getMeta<K extends keyof InitialStateMeta>(
  prop: K,
): InitialStateMeta[K] | undefined {
  return initialState?.meta[prop];
}

export let activityApiEnabled = getMeta('activity_api_enabled');
export let autoPlayGif = getMeta('auto_play_gif');
export let boostModal = getMeta('boost_modal');
export let quickBoosting = getMeta('quick_boosting');
export let deleteModal = getMeta('delete_modal');
export let missingAltTextModal = getMeta('missing_alt_text_modal');
export let disableSwiping = getMeta('disable_swiping');
export let disableHoverCards = getMeta('disable_hover_cards');
export let disabledAccountId = getMeta('disabled_account_id');
export let displayMedia = getMeta('display_media');
export let domain = getMeta('domain');
export let emojiStyle = getMeta('emoji_style') ?? 'auto';
export let expandSpoilers = getMeta('expand_spoilers');
export let forceSingleColumn = !getMeta('advanced_layout');
export let limitedFederationMode = getMeta('limited_federation_mode');
export let mascot = getMeta('mascot');
export let me = getMeta('me');
export let movedToAccountId = getMeta('moved_to_account_id');
export let owner = getMeta('owner');
export let profile_directory = getMeta('profile_directory');
export let reduceMotion = getMeta('reduce_motion');
export let registrationsOpen = getMeta('registrations_open');
export let repository = getMeta('repository');
export let searchEnabled = getMeta('search_enabled');
export let trendsEnabled = getMeta('trends_enabled');
export let showTrends = getMeta('show_trends');
export let singleUserMode = getMeta('single_user_mode');
export let source_url = getMeta('source_url');
export let localLiveFeedAccess = getMeta('local_live_feed_access');
export let bubbleLiveFeedAccess = getMeta('bubble_live_feed_access');
export let remoteLiveFeedAccess = getMeta('remote_live_feed_access');
export let localTopicFeedAccess = getMeta('local_topic_feed_access');
export let remoteTopicFeedAccess = getMeta('remote_topic_feed_access');
export let title = getMeta('title');
export let customAppIcon = getMeta('custom_app_icon');
export let landingPage = getMeta('landing_page');
export let useBlurhash = getMeta('use_blurhash');
export let usePendingItems = getMeta('use_pending_items');
export let version = getMeta('version');
export const criticalUpdatesPending = initialState?.critical_updates_pending;
export let statusPageUrl = getMeta('status_page_url');
export let sso_redirect = getMeta('sso_redirect');
export let termsOfServiceEnabled = getMeta('terms_of_service_enabled');
export let wrapstodon = getMeta('wrapstodon');

const displayNames =
  // Intl.DisplayNames can be undefined in old browsers
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  Intl.DisplayNames &&
  (new Intl.DisplayNames(getMeta('locale'), {
    type: 'language',
    fallback: 'none',
    languageDisplay: 'standard',
  }) as Intl.DisplayNames | undefined);

export const languages = initialState?.languages.map((lang) => {
  // zh-YUE is not a valid CLDR unicode_language_id
  return [
    lang[0],
    displayNames?.of(lang[0].replace('zh-YUE', 'yue')) ?? lang[1],
    lang[2],
  ] as InitialStateLanguage;
});

// Glitch-soc-specific settings
export const maxFeedHashtags = initialState?.max_feed_hashtags ?? 4;
export let favouriteModal = getMeta('favourite_modal');
export const pollLimits = initialState?.poll_limits;
export let defaultContentType = getMeta('default_content_type');

export function getAccessToken(): string | undefined {
  return getMeta('access_token');
}

// Chuckya-specific settings
export const maxReactions = initialState?.max_reactions ?? 1;
export let visibleReactions = getMeta('visible_reactions');
export let standalone = getMeta('standalone');

export function getBaseURL() {
  return getMeta('base_url');
}

export function loadMetaState() {
  activityApiEnabled = getMeta('activity_api_enabled');
  autoPlayGif = getMeta('auto_play_gif');
  boostModal = getMeta('boost_modal');
  quickBoosting = getMeta('quick_boosting');
  deleteModal = getMeta('delete_modal');
  missingAltTextModal = getMeta('missing_alt_text_modal');
  disableSwiping = getMeta('disable_swiping');
  disableHoverCards = getMeta('disable_hover_cards');
  disabledAccountId = getMeta('disabled_account_id');
  displayMedia = getMeta('display_media');
  domain = getMeta('domain');
  emojiStyle = getMeta('emoji_style') ?? 'auto';
  expandSpoilers = getMeta('expand_spoilers');
  forceSingleColumn = !getMeta('advanced_layout');
  limitedFederationMode = getMeta('limited_federation_mode');
  mascot = getMeta('mascot');
  me = getMeta('me');
  movedToAccountId = getMeta('moved_to_account_id');
  owner = getMeta('owner');
  profile_directory = getMeta('profile_directory');
  reduceMotion = getMeta('reduce_motion');
  registrationsOpen = getMeta('registrations_open');
  repository = getMeta('repository');
  searchEnabled = getMeta('search_enabled');
  trendsEnabled = getMeta('trends_enabled');
  showTrends = getMeta('show_trends');
  singleUserMode = getMeta('single_user_mode');
  source_url = getMeta('source_url');
  localLiveFeedAccess = getMeta('local_live_feed_access');
  bubbleLiveFeedAccess = getMeta('bubble_live_feed_access');
  remoteLiveFeedAccess = getMeta('remote_live_feed_access');
  localTopicFeedAccess = getMeta('local_topic_feed_access');
  remoteTopicFeedAccess = getMeta('remote_topic_feed_access');
  title = getMeta('title');
  customAppIcon = getMeta('custom_app_icon');
  landingPage = getMeta('landing_page');
  useBlurhash = getMeta('use_blurhash');
  usePendingItems = getMeta('use_pending_items');
  version = getMeta('version');
  statusPageUrl = getMeta('status_page_url');
  sso_redirect = getMeta('sso_redirect');
  termsOfServiceEnabled = getMeta('terms_of_service_enabled');
  wrapstodon = getMeta('wrapstodon');

  // glitch
  favouriteModal = getMeta('favourite_modal');
  defaultContentType = getMeta('default_content_type');

  // chuckya
  visibleReactions = getMeta('visible_reactions');
  standalone = getMeta('standalone');

  if (standalone) {
    const initialPath =
      document
        .querySelector('head meta[name=initialPath]')
        ?.getAttribute('content') ?? '';
    hasMultiColumnPath =
      initialPath === '/' ||
      initialPath === '/getting-started' ||
      initialPath === '/home' ||
      initialPath.startsWith('/deck');
  }
}
