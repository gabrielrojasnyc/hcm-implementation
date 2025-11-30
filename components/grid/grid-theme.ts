import { themeQuartz, colorSchemeDark } from 'ag-grid-community';

// Custom dark theme matching HCM platform design
// Base: #0A0A0A, Card: #111111, Border: #262626, Primary: #3B82F6
export const hcmDarkTheme = themeQuartz
  .withPart(colorSchemeDark)
  .withParams({
    backgroundColor: '#0A0A0A',
    foregroundColor: '#FAFAFA',
    browserColorScheme: 'dark',
    headerBackgroundColor: '#111111',
    headerForegroundColor: '#FAFAFA',
    headerTextColor: '#FAFAFA',
    oddRowBackgroundColor: '#0A0A0A',
    rowBackgroundColor: '#0A0A0A',
    rowHoverColor: '#1A1A1A',
    selectedRowBackgroundColor: '#1E3A5F',
    borderColor: '#262626',
    cellHorizontalBorder: '#262626',
    chromeBackgroundColor: '#111111',
    rangeSelectionBorderColor: '#3B82F6',
    accentColor: '#3B82F6',
    fontFamily: 'var(--font-geist-sans), system-ui, sans-serif',
    fontSize: 14,
    headerFontSize: 13,
    headerFontWeight: 600,
    cellHorizontalPadding: 16,
    headerHeight: 48,
    rowHeight: 44,
    borderRadius: 6,
    wrapperBorderRadius: 8,
    spacing: 8,
  });
