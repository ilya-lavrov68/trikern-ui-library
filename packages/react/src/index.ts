/**
 * @trikern/react — flat matte-glass component library.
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
export { SegmentedControl, type SegmentedControlProps } from './components/SegmentedControl'
export { Alert, alertVariants, type AlertProps } from './components/Alert'
export { EmptyState, type EmptyStateProps } from './components/EmptyState'
export { Stat, statVariants, type StatProps } from './components/Stat'
export { Breadcrumb, Pagination, type BreadcrumbProps, type PaginationProps } from './components/Breadcrumb'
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
export {
  Toast,
  ToastTitle,
  ToastDescription,
  ToastProvider,
  Toaster,
  useToast,
  toastVariant,
  type ToastData,
} from './components/Toast'
export { InputGroup, InputGroupAddon, SearchField, inputGroupVariants, type InputGroupProps, type SearchFieldProps } from './components/InputGroup'
export { CommandPalette, type CommandPaletteProps, type Command } from './components/CommandPalette'

/* organisms & complex blocks */
export { Dialog, DialogTrigger, DialogClose, DialogOverlay, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './components/Dialog'
export { Sheet, SheetTrigger, SheetClose, SheetOverlay, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './components/Sheet'
export { Sidebar, SidebarSection, SidebarNavItem, SidebarBrand, SidebarFooter } from './components/Sidebar'
export { Navbar, NavbarBrand, NavbarNav, NavbarLink, NavbarActions } from './components/Navbar'
export { PageHeader, SectionHeader, Footer } from './components/PageHeader'
export { DataTable, type DataTableProps, type DataTableColumn } from './components/DataTable'
export { Kanban, KanbanLane, KanbanCard, type KanbanProps, type KanbanLaneProps, type KanbanCardProps, type KanbanCardData, type KanbanLaneData } from './components/Kanban'
export { Chat, ChatMessage, AIThinking, ChatComposer, type ChatProps, type ChatMessageProps, type ChatComposerProps, type ChatMessageData, type ChatRole } from './components/Chat'
export { Wallet, WalletActions, TransactionRow, type WalletProps, type WalletActionsProps, type TransactionRowProps } from './components/Wallet'
export { IntegrationCard, IntegrationGrid, type IntegrationCardProps, type IntegrationGridProps, type IntegrationStatus } from './components/IntegrationCard'

/* layout helpers */
export { Container, Stack, Flex, Grid, AspectRatio, ScrollArea, type ContainerProps, type StackProps, type FlexProps, type GridProps, type AspectRatioProps, type ScrollAreaProps } from './components/layout'

/* landing blocks */
export { Hero, Bento, BentoCell, CTA, type HeroProps, type BentoProps, type BentoCellProps, type CTAProps } from './components/Landing'

/* Stage 5 — expanded coverage: overlays, data-entry, mobile & feedback */
export { Popover, PopoverTrigger, PopoverAnchor, PopoverClose, PopoverContent, PopoverArrow, PopoverTitle, PopoverDescription } from './components/Popover'
export { AlertDialog, AlertDialogTrigger, AlertDialogOverlay, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel } from './components/AlertDialog'
export { Combobox, type ComboboxProps, type ComboboxOption } from './components/Combobox'
export { Carousel, type CarouselProps } from './components/Carousel'
export { Stepper, type StepperProps, type StepperStep } from './components/Stepper'
export { Rating, type RatingProps } from './components/Rating'
export { List, ListItem, type ListProps, type ListItemProps } from './components/List'
export { Timeline, TimelineItem, type TimelineProps, type TimelineItemProps, type TimelineItemData } from './components/Timeline'
export { BottomNav, BottomNavItem, SafeArea, type BottomNavProps, type BottomNavItemProps, type SafeAreaProps } from './components/BottomNav'
export { DatePicker, type DatePickerProps } from './components/DatePicker'
export { useMediaQuery, useDebouncedValue, useControllable } from './hooks/useMediaQuery'

/* Stage 7 — brand-reference patterns: gradients, wallet, onboarding, AI, content */
export { Gradient, gradientCss, type GradientProps, type GradientDirection } from './components/Gradient'
export { GradientCard, type GradientCardProps } from './components/GradientCard'
export { Checklist, ChecklistItem, checklistItemVariant, type ChecklistProps, type ChecklistItemProps } from './components/Checklist'
export { IconTray, IconTrayItem, type IconTrayProps, type IconTrayItemProps } from './components/IconTray'
export { PromoCard, promoVariant, type PromoCardProps } from './components/PromoCard'
export { AssetRow, assetRowVariant, type AssetRowProps } from './components/AssetRow'
export { AgentCard, agentHeaderVariant, type AgentCardProps } from './components/AgentCard'
export { BigNumber, bigNumberVariant, type BigNumberProps } from './components/BigNumber'
export { ProgressCard, type ProgressCardProps } from './components/ProgressCard'
