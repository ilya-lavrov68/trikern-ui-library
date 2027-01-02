/**
 * @trikern/react — flat matte-glass component library (Material Design 3 core).
 *
 * Import the stylesheet once in your app (it is intentionally NOT bundled
 * into the JS so you control how it is delivered):
 *   import '@trikern/react/styles'
 *
 * Then use components:
 *   import { Button, GlassPanel, ThemeProvider } from '@trikern/react'
 */

/* utils */
export { cn } from './utils/cn'

/* tokens */
export * from './tokens'

/* hooks */
export { ThemeProvider, useTheme, type Theme, type ThemePreference } from './hooks/useTheme'
export { useMediaQuery, useDebouncedValue, useControllable } from './hooks/useMediaQuery'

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
export { Snackbar, SnackbarAction, snackbarVariants, type SnackbarProps, type SnackbarActionProps } from './components/Snackbar'
export { Switch, switchVariants, type SwitchProps } from './components/Switch'
export { Checkbox, checkboxVariants, type CheckboxProps } from './components/Checkbox'
export { Radio, RadioGroup, type RadioProps, type RadioGroupProps } from './components/Radio'
export { Slider, type SliderProps } from './components/Slider'
export { Label, HelperText, ErrorText, labelVariants, type LabelProps } from './components/Label'
export { Input, Textarea, inputVariants, type InputProps, type TextareaProps } from './components/Input'
export { Kbd, kbdVariants, type KbdProps } from './components/Kbd'
export { Tooltip, type TooltipProps } from './components/Tooltip'

/* molecules / patterns */
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardBody,
  CardFooter,
  cardVariants,
  type CardProps,
} from './components/Card'
export { ButtonGroup, ToggleGroup, buttonGroupVariants, type ButtonGroupProps, type ToggleGroupProps } from './components/ButtonGroup'
export { Tabs, TabsList, TabsTrigger, TabsContent, type TabsProps } from './components/Tabs'
export { Accordion, AccordionItem, AccordionHeader, AccordionTrigger, AccordionContent, type AccordionProps } from './components/Accordion'
export {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  type DropdownMenuProps,
} from './components/DropdownMenu'
export {
  Select,
  SelectGroup,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  selectTriggerVariants,
  type SelectProps,
} from './components/Select'

/* overlays */
export { Dialog, DialogTrigger, DialogClose, DialogOverlay, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './components/Dialog'
export { Sheet, SheetTrigger, SheetClose, SheetOverlay, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './components/Sheet'
export { Popover, PopoverTrigger, PopoverAnchor, PopoverClose, PopoverContent, PopoverArrow, PopoverTitle, PopoverDescription } from './components/Popover'
export { AlertDialog, AlertDialogTrigger, AlertDialogOverlay, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel } from './components/AlertDialog'

/* layout helpers */
export { Container, Stack, Flex, Grid, type ContainerProps, type StackProps, type FlexProps, type GridProps } from './components/layout'

/* brand gradient — a separate component (UI surfaces stay monochrome) */
export { Gradient, gradientCss, type GradientProps, type GradientDirection } from './components/Gradient'
export { GradientCard, type GradientCardProps } from './components/GradientCard'
