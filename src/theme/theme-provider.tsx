import type { Theme, ThemeProviderProps as MuiThemeProviderProps } from '@mui/material/styles';
import type {} from './extend-theme-types';
import type { ThemeOptions } from './types';

import { useMemo, useEffect } from 'react';

import CssBaseline from '@mui/material/CssBaseline';
import { useColorScheme, ThemeProvider as ThemeVarsProvider } from '@mui/material/styles';

import { useSettingsContext } from 'src/components/settings';

import { createTheme } from './create-theme';
import { Rtl } from './with-settings/right-to-left';

// ----------------------------------------------------------------------

export type ThemeProviderProps = Partial<MuiThemeProviderProps<Theme>> & {
  themeOverrides?: ThemeOptions;
};

export function ThemeProvider({ themeOverrides, children, ...other }: ThemeProviderProps) {
  const settings = useSettingsContext();

  const theme = useMemo(
    () =>
      createTheme({
        settingsState: settings.state,
        themeOverrides,
      }),
    [settings.state, themeOverrides]
  );

  return (
    <ThemeVarsProvider disableTransitionOnChange theme={theme} {...other}>
      <CssBaseline />
      <ColorSchemeSync />
      <Rtl direction={settings.state.direction}>{children}</Rtl>
    </ThemeVarsProvider>
  );
}

/**
 * 让 MUI 的配色状态始终跟随设置里的 `mode`。
 *
 * `SettingsProvider` 的 mode 是唯一真源；MUI 的 `setMode` 负责写 localStorage
 * (`theme-mode`) 并更新 <html data-color-scheme>，但页面上还有别处直接改
 * settings.state.mode（设置抽屉、重置）。统一在这里同步，避免属性停在旧值：
 * 属性不变时 `[data-color-scheme]` 那套 CSS 变量就不会翻，页面会出现顶栏/背景
 * 还是暗色、内容已是亮色的半切换状态。
 */
function ColorSchemeSync() {
  const settings = useSettingsContext();
  const { mode, colorScheme, setMode } = useColorScheme();
  const desiredMode = settings.state.mode ?? 'system';
  const desiredScheme = desiredMode === 'system' ? colorScheme : desiredMode;

  useEffect(() => {
    if (mode !== desiredMode) {
      setMode(desiredMode);
    }
  }, [desiredMode, mode, setMode]);

  useEffect(() => {
    if (!desiredScheme) return;
    const root = document.documentElement;
    if (root.getAttribute('data-color-scheme') !== desiredScheme) {
      root.setAttribute('data-color-scheme', desiredScheme);
    }
  }, [desiredScheme]);

  return null;
}
