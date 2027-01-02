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
export { Icon, type IconProps } from './components/Icon'
export { LinearGradient, type LinearGradientProps } from './components/LinearGradient'
export { Gradient, gradients, type GradientProps, type GradientDirection } from './components/Gradient'
export { GradientCard, type GradientCardProps } from './components/GradientCard'
export { BigNumber, type BigNumberProps } from './components/BigNumber'
export { ProgressCard, type ProgressCardProps } from './components/ProgressCard'
export { Snackbar, type SnackbarProps, type SnackbarActionProps } from './components/Snackbar'
export { Checklist, ChecklistItem, type ChecklistProps, type ChecklistItemProps, type ChecklistItemState } from './components/Checklist'
export { IconTray, IconTrayItem, type IconTrayProps, type IconTrayItemProps } from './components/IconTray'
export { PromoCard, type PromoCardProps } from './components/PromoCard'
export { AssetRow, type AssetRowProps } from './components/AssetRow'
export { AgentCard, AgentThinking, type AgentCardProps } from './components/AgentCard'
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
