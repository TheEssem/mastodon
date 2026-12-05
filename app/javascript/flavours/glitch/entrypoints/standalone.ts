import { loadAuth } from 'flavours/glitch/features/standalone_ui/auth';
import { fillState } from 'flavours/glitch/fill_state';
import { loadLocale } from 'flavours/glitch/locales';
import { loadPolyfills } from 'flavours/glitch/polyfills';

loadPolyfills()
  .then(loadLocale)
  .then(loadAuth)
  .then(fillState)
  .then(() => import('@/flavours/glitch/main'))
  .then((main) => main.default())
  .catch((e: unknown) => {
    console.error(e);
  });
