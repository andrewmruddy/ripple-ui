import { getDemoShellScrollTop, setDemoShellScrollTop } from './demo-shell-scroll';

export type ChartDemoTheme = 'default' | 'neobrutalist';

export function applyChartInputChange(event: Event, update: (value: string) => void) {
	const target = event.currentTarget as HTMLInputElement | null;
	const nextValue = target?.value ?? '';
	const preservedScrollTop = getDemoShellScrollTop();

	update(nextValue);

	if (!target || typeof window === 'undefined') {
		return;
	}

	window.requestAnimationFrame(() => {
		if (document.activeElement === target) {
			setDemoShellScrollTop(preservedScrollTop);
		}
	});
}

export function getChartEditorClasses(theme: ChartDemoTheme, numeric?: boolean) {
	return [
		'w-full bg-transparent text-sm outline-none',
		theme === 'default' && 'text-zinc-900',
		theme === 'neobrutalist' && 'text-black font-medium',
		numeric && 'text-right',
	];
}

export function toNumber(value: string | number, fallback = 0) {
	const parsed = Number(value);
	return Number.isFinite(parsed) ? parsed : fallback;
}

export function toNonNegativeNumber(value: string | number, fallback = 0) {
	return Math.max(toNumber(value, fallback), 0);
}
