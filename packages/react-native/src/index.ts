/**
 * @trikern/react-native — flat matte-glass components for React Native.
 *
 * Shares the @trikern/tokens design system with @trikern/react so the visual
 * language is identical across web and mobile.
 *
 *   import { ThemeProvider, Button, GlassPanel } from '@trikern/react-native'
 */

/* theme & tokens */
export { ThemeProvider, useTheme, useColors, tokens, type Theme, type ThemePreference, type ThemeContextValue } from './theme'

/* atoms */
export { Button, type ButtonProps, type ButtonVariant, type ButtonSize } from './components/Button'
export { Badge, StatusIndicator, type BadgeProps, type BadgeTone, type StatusIndicatorProps } from './components/Badge'
export { Avatar, type AvatarProps } from './components/Avatar'
export { Input, type InputProps } from './components/Input'
export { Label, HelperText, ErrorText, type LabelProps } from './components/Label'
export { Switch, type SwitchProps } from './components/Switch'
export { GlassPanel, type GlassPanelProps } from './components/GlassPanel'

/* surfaces & layout */
export { Card, type CardProps } from './components/Card'
export { Stack, Flex, type StackProps, type FlexProps } from './components/Layout'

/* mobile shell */
export { BottomNav, BottomNavItem, SafeArea, type BottomNavProps, type BottomNavItemProps, type SafeAreaProps } from './components/BottomNav'
export { Sheet, type SheetProps } from './components/Sheet'
