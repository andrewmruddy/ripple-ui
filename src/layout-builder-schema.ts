export type LayoutBuilderWidgetType = 'stat' | 'notes' | 'table' | 'chart';

export interface LayoutBuilderSlotDefinition {
	id: string;
	label: string;
	description?: string;
	widgetId?: string | null;
	locked?: boolean;
}

export interface LayoutBuilderStatWidgetConfig {
	value: string;
	change: string;
	footer: string;
}

export interface LayoutBuilderNotesWidgetConfig {
	content: string;
	tone: string;
}

export interface LayoutBuilderTableWidgetConfig {
	columns: string[];
	rows: string[][];
}

export interface LayoutBuilderChartWidgetConfig {
	chartStyle: string;
	xLabel: string;
	yLabel: string;
}

interface LayoutBuilderWidgetBase<TType extends LayoutBuilderWidgetType, TConfig> {
	id: string;
	type: TType;
	title: string;
	summary?: string;
	kind?: string;
	config: TConfig;
}

export type LayoutBuilderStatWidget = LayoutBuilderWidgetBase<
	'stat',
	LayoutBuilderStatWidgetConfig
>;
export type LayoutBuilderNotesWidget = LayoutBuilderWidgetBase<
	'notes',
	LayoutBuilderNotesWidgetConfig
>;
export type LayoutBuilderTableWidget = LayoutBuilderWidgetBase<
	'table',
	LayoutBuilderTableWidgetConfig
>;
export type LayoutBuilderChartWidget = LayoutBuilderWidgetBase<
	'chart',
	LayoutBuilderChartWidgetConfig
>;

export type LayoutBuilderWidgetInstance =
	| LayoutBuilderStatWidget
	| LayoutBuilderNotesWidget
	| LayoutBuilderTableWidget
	| LayoutBuilderChartWidget;

export interface GridPlacement {
	x: number;
	y: number;
	w: number;
	h: number;
}

export interface LayoutBuilderCanvasItem extends GridPlacement {
	id: string;
	widgetId: string;
	locked?: boolean;
}

export interface LayoutBuilderCanvasDefinition {
	columns: number;
	rowHeight?: number;
	items: LayoutBuilderCanvasItem[];
}

export interface LayoutBuilderCanvasDocument {
	version: 3;
	canvas: LayoutBuilderCanvasDefinition;
	widgets: Record<string, LayoutBuilderWidgetInstance>;
}

export interface LayoutBuilderDocumentV2 {
	version: 2;
	layout: LayoutBuilderSlotDefinition[];
	widgets: Record<string, LayoutBuilderWidgetInstance>;
}

export interface LayoutBuilderWidgetCatalogItem {
	type: LayoutBuilderWidgetType;
	label: string;
	description: string;
	kind: string;
	defaultPlacement: Pick<GridPlacement, 'w' | 'h'>;
}

export const layoutBuilderWidgetCatalog: LayoutBuilderWidgetCatalogItem[] = [
	{
		type: 'stat',
		label: 'Stat',
		description: 'Headline KPI block with a value and trend.',
		kind: 'Summary',
		defaultPlacement: { w: 1, h: 1 },
	},
	{
		type: 'notes',
		label: 'Notes',
		description: 'Narrative context and commentary.',
		kind: 'Context',
		defaultPlacement: { w: 1, h: 1 },
	},
	{
		type: 'table',
		label: 'Table',
		description: 'Compact execution or risk detail.',
		kind: 'Table',
		defaultPlacement: { w: 1, h: 1 },
	},
	{
		type: 'chart',
		label: 'Chart',
		description: 'Analytical visual placeholder with labels.',
		kind: 'Chart',
		defaultPlacement: { w: 1, h: 1 },
	},
];

export function cloneLayoutBuilderDocument(
	document: LayoutBuilderCanvasDocument
): LayoutBuilderCanvasDocument {
	return JSON.parse(JSON.stringify(document)) as LayoutBuilderCanvasDocument;
}

export function createLayoutBuilderWidget(
	type: LayoutBuilderWidgetType,
	id: string
): LayoutBuilderWidgetInstance {
	if (type === 'stat') {
		return {
			id,
			type,
			title: 'New KPI',
			summary: 'Fresh metric added from the palette.',
			kind: 'Summary',
			config: {
				value: '128',
				change: '+6.4%',
				footer: 'Updated just now',
			},
		};
	}

	if (type === 'notes') {
		return {
			id,
			type,
			title: 'New Notes Block',
			summary: 'Analyst commentary for this section.',
			kind: 'Context',
			config: {
				content:
					'Capture the narrative behind this section so the dashboard is not just numbers.',
				tone: 'Informational',
			},
		};
	}

	if (type === 'table') {
		return {
			id,
			type,
			title: 'New Table',
			summary: 'Compact operating detail for the selected view.',
			kind: 'Table',
			config: {
				columns: ['Owner', 'Status', 'Due'],
				rows: [
					['Mia', 'Review', 'Today'],
					['Andre', 'Ready', 'Thu'],
					['Nina', 'Blocked', 'Fri'],
				],
			},
		};
	}

	return {
		id,
		type: 'chart',
		title: 'New Chart',
		summary: 'Analytical placeholder ready for a data binding later.',
		kind: 'Chart',
		config: {
			chartStyle: 'Line',
			xLabel: 'Time',
			yLabel: 'Value',
		},
	};
}

export function isLayoutBuilderWidgetInstance(
	value: unknown
): value is LayoutBuilderWidgetInstance {
	if (!value || typeof value !== 'object') {
		return false;
	}

	const widget = value as Record<string, unknown>;

	if (
		typeof widget.id !== 'string' ||
		typeof widget.type !== 'string' ||
		typeof widget.title !== 'string' ||
		(widget.summary != null && typeof widget.summary !== 'string') ||
		(widget.kind != null && typeof widget.kind !== 'string') ||
		!widget.config ||
		typeof widget.config !== 'object'
	) {
		return false;
	}

	if (widget.type === 'stat') {
		const config = widget.config as Record<string, unknown>;
		return (
			typeof config.value === 'string' &&
			typeof config.change === 'string' &&
			typeof config.footer === 'string'
		);
	}

	if (widget.type === 'notes') {
		const config = widget.config as Record<string, unknown>;
		return typeof config.content === 'string' && typeof config.tone === 'string';
	}

	if (widget.type === 'table') {
		const config = widget.config as Record<string, unknown>;
		return (
			Array.isArray(config.columns) &&
			config.columns.every((column) => typeof column === 'string') &&
			Array.isArray(config.rows) &&
			config.rows.every(
				(row) => Array.isArray(row) && row.every((cell) => typeof cell === 'string')
			)
		);
	}

	if (widget.type === 'chart') {
		const config = widget.config as Record<string, unknown>;
		return (
			typeof config.chartStyle === 'string' &&
			typeof config.xLabel === 'string' &&
			typeof config.yLabel === 'string'
		);
	}

	return false;
}

function isGridPlacement(value: unknown): value is GridPlacement {
	if (!value || typeof value !== 'object') {
		return false;
	}

	const placement = value as Record<string, unknown>;
	return (
		typeof placement.x === 'number' &&
		typeof placement.y === 'number' &&
		typeof placement.w === 'number' &&
		typeof placement.h === 'number'
	);
}

function isCanvasItem(value: unknown): value is LayoutBuilderCanvasItem {
	if (!value || typeof value !== 'object') {
		return false;
	}

	const item = value as Record<string, unknown>;
	return (
		typeof item.id === 'string' &&
		typeof item.widgetId === 'string' &&
		isGridPlacement(item) &&
		(item.locked == null || typeof item.locked === 'boolean')
	);
}

export function isLayoutBuilderDocumentV2(value: unknown): value is LayoutBuilderDocumentV2 {
	if (!value || typeof value !== 'object') {
		return false;
	}

	const document = value as Record<string, unknown>;

	if (
		document.version !== 2 ||
		!Array.isArray(document.layout) ||
		!document.widgets ||
		typeof document.widgets !== 'object'
	) {
		return false;
	}

	const layout = document.layout as unknown[];
	const widgets = document.widgets as Record<string, unknown>;

	if (
		!layout.every((slot) => {
			if (!slot || typeof slot !== 'object') {
				return false;
			}

			const entry = slot as Record<string, unknown>;
			return (
				typeof entry.id === 'string' &&
				typeof entry.label === 'string' &&
				(entry.description == null || typeof entry.description === 'string') &&
				(entry.widgetId == null || typeof entry.widgetId === 'string') &&
				(entry.locked == null || typeof entry.locked === 'boolean')
			);
		})
	) {
		return false;
	}

	if (!Object.values(widgets).every(isLayoutBuilderWidgetInstance)) {
		return false;
	}

	return true;
}

export function isLayoutBuilderCanvasDocument(
	value: unknown
): value is LayoutBuilderCanvasDocument {
	if (!value || typeof value !== 'object') {
		return false;
	}

	const document = value as Record<string, unknown>;

	if (
		document.version !== 3 ||
		!document.canvas ||
		typeof document.canvas !== 'object' ||
		!document.widgets ||
		typeof document.widgets !== 'object'
	) {
		return false;
	}

	const canvas = document.canvas as Record<string, unknown>;
	const widgets = document.widgets as Record<string, unknown>;

	if (
		typeof canvas.columns !== 'number' ||
		(canvas.rowHeight != null && typeof canvas.rowHeight !== 'number') ||
		!Array.isArray(canvas.items)
	) {
		return false;
	}

	if (
		!canvas.items.every(isCanvasItem) ||
		!Object.values(widgets).every(isLayoutBuilderWidgetInstance)
	) {
		return false;
	}

	for (const item of canvas.items as LayoutBuilderCanvasItem[]) {
		if (!widgets[item.widgetId]) {
			return false;
		}
	}

	return true;
}

export function getCatalogItem(type: LayoutBuilderWidgetType) {
	return layoutBuilderWidgetCatalog.find((item) => item.type === type);
}

export function normalizePlacement(placement: GridPlacement, columns: number): GridPlacement {
	const width = Math.max(1, Math.min(placement.w, columns));
	const height = Math.max(1, placement.h);
	const x = Math.max(0, Math.min(placement.x, Math.max(columns - width, 0)));
	const y = Math.max(0, placement.y);

	return { x, y, w: width, h: height };
}

export function placementsOverlap(a: GridPlacement, b: GridPlacement) {
	return !(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y);
}

export function resolveCanvasCollision(
	items: LayoutBuilderCanvasItem[],
	movingItemId: string,
	nextPlacement: GridPlacement,
	columns: number
): GridPlacement {
	let resolved = normalizePlacement(nextPlacement, columns);
	let safety = 0;

	while (safety < 100) {
		const overlapping = items
			.filter((item) => item.id !== movingItemId)
			.find((item) => placementsOverlap(resolved, item));

		if (!overlapping) {
			return resolved;
		}

		resolved = {
			...resolved,
			y: overlapping.y + overlapping.h,
		};
		safety += 1;
	}

	return resolved;
}

export function findNextCanvasPlacement(
	items: LayoutBuilderCanvasItem[],
	size: Pick<GridPlacement, 'w' | 'h'>,
	columns: number
): GridPlacement {
	const width = Math.max(1, Math.min(size.w, columns));
	const height = Math.max(1, size.h);

	for (let y = 0; y < 200; y += 1) {
		for (let x = 0; x <= columns - width; x += 1) {
			const candidate = { x, y, w: width, h: height };
			const overlaps = items.some((item) => placementsOverlap(candidate, item));

			if (!overlaps) {
				return candidate;
			}
		}
	}

	return {
		x: 0,
		y: items.reduce((max, item) => Math.max(max, item.y + item.h), 0),
		w: width,
		h: height,
	};
}

const v2StarterPlacements: GridPlacement[] = [
	{ x: 0, y: 0, w: 2, h: 1 },
	{ x: 2, y: 0, w: 2, h: 2 },
	{ x: 0, y: 1, w: 2, h: 2 },
	{ x: 0, y: 3, w: 2, h: 2 },
	{ x: 2, y: 2, w: 2, h: 2 },
	{ x: 0, y: 5, w: 4, h: 2 },
];

export function migrateV2DocumentToV3(
	document: LayoutBuilderDocumentV2
): LayoutBuilderCanvasDocument {
	const items: LayoutBuilderCanvasItem[] = [];
	let fallbackIndex = 0;

	for (const slot of document.layout) {
		if (!slot.widgetId || !document.widgets[slot.widgetId]) {
			continue;
		}

		const widget = document.widgets[slot.widgetId];
		const placement =
			v2StarterPlacements[fallbackIndex] ??
			findNextCanvasPlacement(
				items,
				getCatalogItem(widget.type)?.defaultPlacement ?? { w: 2, h: 2 },
				4
			);

		items.push({
			id: `item-${slot.widgetId}`,
			widgetId: slot.widgetId,
			...placement,
			locked: slot.locked,
		});
		fallbackIndex += 1;
	}

	return {
		version: 3,
		canvas: {
			columns: 4,
			rowHeight: 132,
			items,
		},
		widgets: document.widgets,
	};
}
