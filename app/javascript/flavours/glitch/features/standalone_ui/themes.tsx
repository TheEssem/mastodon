import { useEffect, useState } from 'react';

import { standalone } from 'flavours/glitch/initial_state';
import { useAppSelector } from 'flavours/glitch/store';

export const ThemeProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const skin = useAppSelector(
    (state) => state.local_settings.get('skin') ?? 'default',
  ) as string;
  const colorScheme = useAppSelector(
    (state) => state.local_settings.get('color_scheme') ?? 'auto',
  ) as string;
  const contrast = useAppSelector((state) =>
    state.local_settings.get('contrast'),
  ) as boolean;
  const systemFont = useAppSelector((state) =>
    state.local_settings.get('system_font'),
  ) as boolean;
  const customScrollbars = useAppSelector((state) =>
    state.local_settings.get('custom_scrollbars'),
  ) as boolean;
  const reduceMotion = useAppSelector((state) =>
    state.local_settings.get('reduce_motion'),
  ) as boolean;

  const [href, setHref] = useState<string>('');

  useEffect(() => {
    async function loadSkin() {
      const { default: path } = (await import(
        `@/skins/glitch/${skin}/common.scss?url`
      )) as { default: string };
      setHref(path);

      if (colorScheme === 'auto') {
        document.documentElement.dataset.systemTheme = 'true';
        document.documentElement.dataset.colorScheme = window.matchMedia(
          '(prefers-color-scheme: dark)',
        ).matches
          ? 'dark'
          : 'light';
      } else {
        delete document.documentElement.dataset.systemTheme;
        document.documentElement.dataset.colorScheme = colorScheme;
      }
      document.documentElement.dataset.contrast = contrast ? 'high' : 'auto';

      if (systemFont) {
        document.documentElement.classList.add('system-font');
      } else {
        document.documentElement.classList.remove('system-font');
      }

      if (customScrollbars) {
        document.documentElement.classList.add('custom-scrollbars');
      } else {
        document.documentElement.classList.remove('custom-scrollbars');
      }

      if (reduceMotion) {
        document.documentElement.classList.remove('no-reduce-motion');
        document.documentElement.classList.add('reduce-motion');
      } else {
        document.documentElement.classList.remove('reduce-motion');
        document.documentElement.classList.add('no-reduce-motion');
      }
    }
    if (standalone) {
      void loadSkin();
    }
  }, [skin, colorScheme, contrast, systemFont, customScrollbars, reduceMotion]);

  return (
    <>
      {standalone && href !== '' ? (
        <link
          rel='stylesheet'
          crossOrigin='anonymous'
          media='all'
          href={href}
        />
      ) : null}
      {children}
    </>
  );
};
