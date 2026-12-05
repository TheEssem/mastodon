import { getBaseURL } from "flavours/glitch/initial_state";

export const preferencesLink = `${getBaseURL() ?? ''}/settings/preferences`;
export const profileLink = '/settings/profile';
export const signOutLink = '/auth/sign_out';
export const privacyPolicyLink = '/privacy-policy';
export const accountAdminLink = (id) => `${getBaseURL() ?? ''}/admin/accounts/${id}`;
export const statusAdminLink = (account_id, status_id) => `/admin/accounts/${account_id}/statuses/${status_id}`;
export const filterEditLink = (id) => `/filters/${id}/edit`;
export const relationshipsLink = '/relationships';
export const securityLink = '/auth/edit';
export const preferenceLink = (setting_name) => {
  switch (setting_name) {
  case 'user_setting_expand_spoilers':
  case 'user_setting_disable_swiping':
    return `${getBaseURL() ?? ''}/settings/preferences/appearance#${setting_name}`;
  default:
    return (getBaseURL() ?? '') + preferencesLink;
  }
};
