import type { Component } from 'ripple';
import { DemoLayout } from './components/demo-layout.ripple';
import { Home } from './routes/home.ripple';
import { AccordionDemo } from './routes/accordion.ripple';
import { AlertDemo } from './routes/alert.ripple';
import { AreaChartDemo } from './routes/area-chart.ripple';
import { AvatarDemo } from './routes/avatar.ripple';
import { BadgeDemo } from './routes/badge.ripple';
import { BarChartDemo } from './routes/bar-chart.ripple';
import { BoxPlotDemo } from './routes/boxplot.ripple';
import { BreadcrumbDemo } from './routes/breadcrumb.ripple';
import { BulletChartDemo } from './routes/bullet-chart.ripple';
import { ButtonDemo as ButtonOllamaDemo } from './routes/button-ollama.ripple';
import { ButtonDemo } from './routes/button.ripple';
import { CardDemo } from './routes/card.ripple';
import { CheckboxDemo } from './routes/checkbox.ripple';
import { ComboboxDemo } from './routes/combobox.ripple';
import { CommandDemo } from './routes/command.ripple';
import { ContextMenuDemo } from './routes/context-menu.ripple';
import { ControlChartDemo } from './routes/control-chart.ripple';
import { DashboardPlaygroundDemo } from './routes/dashboard.ripple';
import { DatePickerDemo } from './routes/date-picker.ripple';
import { DateRangePickerDemo } from './routes/date-range-picker.ripple';
import { DescriptionListDemo } from './routes/description-list.ripple';
import { DialogDemo } from './routes/dialog.ripple';
import { DropdownMenuDemo } from './routes/dropdown.ripple';
import { EwmaChartDemo } from './routes/ewma-chart.ripple';
import { FieldDemo } from './routes/field.ripple';
import { FunnelChartDemo } from './routes/funnel-chart.ripple';
import { GanttChartDemo } from './routes/gantt-chart.ripple';
import { HeatMapDemo } from './routes/heat-map.ripple';
import { HistogramChartDemo } from './routes/histogram.ripple';
import { InputDemo } from './routes/input.ripple';
import { LayoutBuilderDemo } from './routes/layout-builder.ripple';
import { LineChartDemo } from './routes/line-chart.ripple';
import { LoginPlaygroundDemo } from './routes/login.ripple';
import { MailInboxPlaygroundDemo } from './routes/mail-inbox.ripple';
import { ParetoChartDemo } from './routes/pareto.ripple';
import { PickChartDemo } from './routes/pick-chart.ripple';
import { PieChartDemo } from './routes/pie.ripple';
import { PopoverDemo } from './routes/popover.ripple';
import { ProgressDemo } from './routes/progress.ripple';
import { RadioGroupDemo } from './routes/radio-group.ripple';
import { RangeSliderDemo } from './routes/range-slider.ripple';
import { ScatterPlotDemo } from './routes/scatter.ripple';
import { SelectDemo } from './routes/select.ripple';
import { SheetDemo } from './routes/sheet.ripple';
import { SidebarDemo } from './routes/sidebar.ripple';
import { SkeletonDemo } from './routes/skeleton.ripple';
import { SplitPanelDemo } from './routes/split-panel.ripple';
import { SignupPlaygroundDemo } from './routes/signup.ripple';
import { StatCardDemo } from './routes/stat-card.ripple';
import { StepperDemo } from './routes/stepper.ripple';
import { SwitchDemo } from './routes/switch.ripple';
import { TableDemo, TableInteractiveDemo } from './routes/table.ripple';
import { TabsDemo } from './routes/tabs.ripple';
import { TextareaDemo } from './routes/textarea.ripple';
import { ToastDemo } from './routes/toast.ripple';
import { TooltipDemo } from './routes/tooltip.ripple';

export interface RouteConfig {
	path: string;
	component: Component;
	layout?: Component;
	layoutTitle?: string;
	title?: string;
	label?: string;
	group?: string;
	groupOrder?: number;
	icon?: string;
	order?: number;
	showInSidebar?: boolean;
}

interface DemoRouteOptions {
	layoutTitle?: string;
	label: string;
	group: string;
	groupOrder: number;
	icon: string;
	order: number;
	showInSidebar?: boolean;
}

function demoRoute(path: string, component: Component, options: DemoRouteOptions): RouteConfig {
	return {
		path,
		component,
		layout: DemoLayout,
		layoutTitle: options.layoutTitle ?? options.label,
		label: options.label,
		group: options.group,
		groupOrder: options.groupOrder,
		icon: options.icon,
		order: options.order,
		showInSidebar: options.showInSidebar ?? true,
	};
}

export const routes: RouteConfig[] = [
	{
		path: '/',
		component: Home,
		showInSidebar: false,
		label: 'Home',
	},

	demoRoute('/button', ButtonDemo, {
		label: 'Button',
		group: 'Basics',
		groupOrder: 1,
		icon: 'BT',
		order: 1,
	}),
	demoRoute('/button-ollama', ButtonOllamaDemo, {
		label: 'Button Ollama',
		group: 'Basics',
		groupOrder: 1,
		icon: 'BO',
		order: 2,
	}),
	demoRoute('/badge', BadgeDemo, {
		label: 'Badge',
		group: 'Basics',
		groupOrder: 1,
		icon: 'BD',
		order: 3,
	}),
	demoRoute('/avatar', AvatarDemo, {
		label: 'Avatar',
		group: 'Basics',
		groupOrder: 1,
		icon: 'AV',
		order: 4,
	}),
	demoRoute('/card', CardDemo, {
		label: 'Card',
		group: 'Basics',
		groupOrder: 1,
		icon: 'CD',
		order: 5,
	}),
	demoRoute('/progress', ProgressDemo, {
		label: 'Progress',
		group: 'Basics',
		groupOrder: 1,
		icon: 'PR',
		order: 6,
	}),
	demoRoute('/skeleton', SkeletonDemo, {
		label: 'Skeleton',
		group: 'Basics',
		groupOrder: 1,
		icon: 'SK',
		order: 7,
	}),

	demoRoute('/input', InputDemo, {
		label: 'Input',
		group: 'Forms',
		groupOrder: 2,
		icon: 'IN',
		order: 1,
	}),
	demoRoute('/textarea', TextareaDemo, {
		label: 'Textarea',
		group: 'Forms',
		groupOrder: 2,
		icon: 'TA',
		order: 2,
	}),
	demoRoute('/field', FieldDemo, {
		label: 'Field',
		group: 'Forms',
		groupOrder: 2,
		icon: 'FD',
		order: 3,
	}),
	demoRoute('/select', SelectDemo, {
		label: 'Select',
		group: 'Forms',
		groupOrder: 2,
		icon: 'SL',
		order: 4,
	}),
	demoRoute('/combobox', ComboboxDemo, {
		label: 'Combobox',
		group: 'Forms',
		groupOrder: 2,
		icon: 'CB',
		order: 5,
	}),
	demoRoute('/checkbox', CheckboxDemo, {
		label: 'Checkbox',
		group: 'Forms',
		groupOrder: 2,
		icon: 'CK',
		order: 6,
	}),
	demoRoute('/radio-group', RadioGroupDemo, {
		label: 'Radio Group',
		group: 'Forms',
		groupOrder: 2,
		icon: 'RG',
		order: 7,
	}),
	demoRoute('/switch', SwitchDemo, {
		label: 'Switch',
		group: 'Forms',
		groupOrder: 2,
		icon: 'SW',
		order: 8,
	}),
	demoRoute('/date-picker', DatePickerDemo, {
		label: 'Date Picker',
		group: 'Forms',
		groupOrder: 2,
		icon: 'DP',
		order: 9,
	}),
	demoRoute('/date-range-picker', DateRangePickerDemo, {
		label: 'Date Range',
		group: 'Forms',
		groupOrder: 2,
		icon: 'DR',
		order: 10,
	}),
	demoRoute('/range-slider', RangeSliderDemo, {
		label: 'Range Slider',
		group: 'Forms',
		groupOrder: 2,
		icon: 'RS',
		order: 11,
	}),

	demoRoute('/dialog', DialogDemo, {
		label: 'Dialog',
		group: 'Overlay',
		groupOrder: 3,
		icon: 'DG',
		order: 1,
	}),
	demoRoute('/dropdown', DropdownMenuDemo, {
		label: 'Dropdown',
		group: 'Overlay',
		groupOrder: 3,
		icon: 'DD',
		order: 2,
	}),
	demoRoute('/popover', PopoverDemo, {
		label: 'Popover',
		group: 'Overlay',
		groupOrder: 3,
		icon: 'PO',
		order: 3,
	}),
	demoRoute('/tooltip', TooltipDemo, {
		label: 'Tooltip',
		group: 'Overlay',
		groupOrder: 3,
		icon: 'TT',
		order: 4,
	}),
	demoRoute('/sheet', SheetDemo, {
		label: 'Sheet',
		group: 'Overlay',
		groupOrder: 3,
		icon: 'SH',
		order: 5,
	}),
	demoRoute('/toast', ToastDemo, {
		label: 'Toast',
		group: 'Overlay',
		groupOrder: 3,
		icon: 'TS',
		order: 6,
	}),
	demoRoute('/context-menu', ContextMenuDemo, {
		label: 'Context Menu',
		group: 'Overlay',
		groupOrder: 3,
		icon: 'CM',
		order: 7,
	}),

	demoRoute('/accordion', AccordionDemo, {
		label: 'Accordion',
		group: 'Navigation',
		groupOrder: 4,
		icon: 'AC',
		order: 1,
	}),
	demoRoute('/tabs', TabsDemo, {
		label: 'Tabs',
		group: 'Navigation',
		groupOrder: 4,
		icon: 'TB',
		order: 2,
	}),
	demoRoute('/breadcrumb', BreadcrumbDemo, {
		label: 'Breadcrumb',
		group: 'Navigation',
		groupOrder: 4,
		icon: 'BC',
		order: 3,
	}),
	demoRoute('/sidebar', SidebarDemo, {
		label: 'Sidebar',
		group: 'Navigation',
		groupOrder: 4,
		icon: 'SB',
		order: 4,
	}),
	demoRoute('/command', CommandDemo, {
		label: 'Command',
		group: 'Navigation',
		groupOrder: 4,
		icon: 'CP',
		order: 5,
	}),
	demoRoute('/stepper', StepperDemo, {
		label: 'Stepper',
		group: 'Navigation',
		groupOrder: 4,
		icon: 'ST',
		order: 6,
	}),

	demoRoute('/alert', AlertDemo, {
		label: 'Alert',
		group: 'Data Display',
		groupOrder: 5,
		icon: 'AL',
		order: 1,
	}),
	demoRoute('/description-list', DescriptionListDemo, {
		label: 'Description List',
		group: 'Data Display',
		groupOrder: 5,
		icon: 'DL',
		order: 2,
	}),
	demoRoute('/stat-card', StatCardDemo, {
		label: 'Stat Card',
		group: 'Data Display',
		groupOrder: 5,
		icon: 'SC',
		order: 3,
	}),
	demoRoute('/table', TableDemo, {
		label: 'Table',
		group: 'Data Display',
		groupOrder: 5,
		icon: 'TE',
		order: 4,
	}),
	demoRoute('/table-interactive', TableInteractiveDemo, {
		label: 'Interactive Table',
		group: 'Data Display',
		groupOrder: 5,
		icon: 'IT',
		order: 5,
	}),
	demoRoute('/split-panel', SplitPanelDemo, {
		label: 'Split Panel',
		group: 'Data Display',
		groupOrder: 5,
		icon: 'SP',
		order: 6,
	}),

	demoRoute('/line-chart', LineChartDemo, {
		label: 'Line Chart',
		group: 'Charts',
		groupOrder: 6,
		icon: 'LN',
		order: 1,
	}),
	demoRoute('/area-chart', AreaChartDemo, {
		label: 'Area Chart',
		group: 'Charts',
		groupOrder: 6,
		icon: 'AR',
		order: 2,
	}),
	demoRoute('/bar-chart', BarChartDemo, {
		label: 'Bar Chart',
		group: 'Charts',
		groupOrder: 6,
		icon: 'BR',
		order: 3,
	}),
	demoRoute('/pie', PieChartDemo, {
		label: 'Pie Chart',
		group: 'Charts',
		groupOrder: 6,
		icon: 'PI',
		order: 4,
	}),
	demoRoute('/scatter', ScatterPlotDemo, {
		label: 'Scatter Plot',
		group: 'Charts',
		groupOrder: 6,
		icon: 'SP',
		order: 5,
	}),
	demoRoute('/histogram', HistogramChartDemo, {
		label: 'Histogram',
		group: 'Charts',
		groupOrder: 6,
		icon: 'HG',
		order: 6,
	}),
	demoRoute('/boxplot', BoxPlotDemo, {
		label: 'Box Plot',
		group: 'Charts',
		groupOrder: 6,
		icon: 'BP',
		order: 7,
	}),
	demoRoute('/heat-map', HeatMapDemo, {
		label: 'Heat Map',
		group: 'Charts',
		groupOrder: 6,
		icon: 'HM',
		order: 8,
	}),
	demoRoute('/gantt-chart', GanttChartDemo, {
		label: 'Gantt Chart',
		group: 'Charts',
		groupOrder: 6,
		icon: 'GT',
		order: 9,
	}),
	demoRoute('/charts/pick-chart-demo', PickChartDemo, {
		label: 'Pick Chart',
		group: 'Charts',
		groupOrder: 6,
		icon: 'PK',
		order: 10,
	}),
	demoRoute('/control-chart', ControlChartDemo, {
		label: 'Control Chart',
		group: 'Charts',
		groupOrder: 6,
		icon: 'CC',
		order: 11,
	}),
	demoRoute('/ewma-chart', EwmaChartDemo, {
		label: 'EWMA Chart',
		group: 'Charts',
		groupOrder: 6,
		icon: 'EW',
		order: 12,
	}),
	demoRoute('/funnel-chart', FunnelChartDemo, {
		label: 'Funnel Chart',
		group: 'Charts',
		groupOrder: 6,
		icon: 'FU',
		order: 13,
	}),
	demoRoute('/bullet-chart', BulletChartDemo, {
		label: 'Bullet Chart',
		group: 'Charts',
		groupOrder: 6,
		icon: 'BU',
		order: 14,
	}),
	demoRoute('/pareto', ParetoChartDemo, {
		label: 'Pareto Chart',
		group: 'Charts',
		groupOrder: 6,
		icon: 'PA',
		order: 15,
	}),
	demoRoute('/dashboard', DashboardPlaygroundDemo, {
		label: 'Dashboard',
		group: 'Playground',
		groupOrder: 7,
		icon: 'DB',
		order: 1,
	}),
	demoRoute('/layout-builder', LayoutBuilderDemo, {
		label: 'Layout Builder',
		group: 'Playground',
		groupOrder: 7,
		icon: 'LB',
		order: 2,
	}),
	demoRoute('/mail-inbox', MailInboxPlaygroundDemo, {
		label: 'Mail Inbox',
		group: 'Playground',
		groupOrder: 7,
		icon: 'MI',
		order: 3,
	}),
	demoRoute('/login', LoginPlaygroundDemo, {
		label: 'Login',
		group: 'Playground',
		groupOrder: 7,
		icon: 'LG',
		order: 4,
	}),
	demoRoute('/signup', SignupPlaygroundDemo, {
		label: 'Sign Up',
		group: 'Playground',
		groupOrder: 7,
		icon: 'SU',
		order: 5,
	}),
];
