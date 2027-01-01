/**
 * @trikern/ui — flat matte-glass component library.
 *
 * Import the stylesheet once in your app (it is intentionally NOT bundled
 * into the JS so you control how it is delivered):
 *   import '@trikern/ui/styles'
 *
 * Then use components:
 *   import { Button, GlassPanel, ThemeProvider } from '@trikern/ui'
 */

/* utils */
export { cn } from './utils/cn'

/* tokens */
export * from './tokens'

/* hooks */
export { ThemeProvider, useTheme, type Theme, type ThemePreference } from './hooks/useTheme'

/* foundation components */
export { Logo, LogoMark, type LogoProps } from './components/Logo'
export { Icon, type IconProps, type IconStyle } from './components/Icon'
export { GlassPanel, glassPanelVariants, type GlassPanelProps } from './components/GlassPanel'

/* primitives / atoms */
export { Button, ButtonLink, ButtonIcon, buttonVariants, type ButtonProps, type ButtonLinkProps } from './components/Button'
export { IconButton, IconButtonLink, iconButtonVariants, type IconButtonProps, type IconButtonLinkProps } from './components/IconButton'
export { Badge, badgeVariants, type BadgeProps, StatusIndicator, type StatusIndicatorProps } from './components/Badge'
export { Avatar, AvatarGroup, avatarVariants, type AvatarProps, type AvatarGroupProps } from './components/Avatar'
export { Separator, separatorVariants, type SeparatorProps } from './components/Separator'
export { Spinner, spinnerVariants, type SpinnerProps } from './components/Spinner'
export { Skeleton, type SkeletonProps } from './components/Skeleton'
export { Progress, CircularProgress, type ProgressProps, type CircularProgressProps } from './components/Progress'
export { Switch, switchVariants, type SwitchProps } from './components/Switch'
export { Checkbox, checkboxVariants, type CheckboxProps } from './components/Checkbox'
export { Radio, RadioGroup, type RadioProps, type RadioGroupProps } from './components/Radio'
export { Slider, type SliderProps } from './components/Slider'
export { Label, HelperText, ErrorText, labelVariants, type LabelProps } from './components/Label'
export { Input, Textarea, inputVariants, type InputProps, type TextareaProps } from './components/Input'
export { Kbd, kbdVariants, type KbdProps } from './components/Kbd'
export { Tooltip, type TooltipProps } from './components/Tooltip'
