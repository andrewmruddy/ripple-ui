let mainContentScrollHost: HTMLDivElement | null = null;

export function setDemoShellScrollHost(node: HTMLDivElement | null) {
	mainContentScrollHost = node;
}

export function getDemoShellScrollHost() {
	return mainContentScrollHost;
}

export function getDemoShellScrollTop() {
	return mainContentScrollHost?.scrollTop ?? 0;
}

export function setDemoShellScrollTop(scrollTop: number) {
	if (!mainContentScrollHost) {
		return;
	}

	mainContentScrollHost.scrollTop = scrollTop;
}
