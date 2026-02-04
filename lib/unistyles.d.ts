import 'react-native-unistyles';
import type { AppBreakpoints, AppThemes } from '../unistyles';

declare module 'react-native-unistyles' {
  export interface UnistylesThemes extends AppThemes {}
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}
