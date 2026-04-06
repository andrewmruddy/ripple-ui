export type DemoTheme = 'default' | 'neobrutalist';

export function getGlobalDemoTheme(): DemoTheme {
	if (typeof document === 'undefined') {
		return 'default';
	}

	const theme = document.documentElement.dataset.rippleTheme;
	return theme === 'neobrutalist' ? 'neobrutalist' : 'default';
}

export function resolveDemoTheme<T extends DemoTheme>(theme?: T): T {
	return (theme ?? getGlobalDemoTheme()) as T;
}
