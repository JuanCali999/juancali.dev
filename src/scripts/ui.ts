type ThemeName = 'dark' | 'light';

const COMMANDS: Record<string, string> = {
	help: 'help',
	'?': 'help',
	whoami: 'whoami',
	about: 'whoami',
	projects: 'projects',
	proyectos: 'projects',
	skills: 'skills',
	habilidades: 'skills',
	experience: 'experience',
	experiencia: 'experience',
	theme: 'theme',
	tema: 'theme',
	clear: 'clear',
	cls: 'clear',
};

function currentTheme(): ThemeName {
	return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function toggleTheme(status: HTMLElement | null, on: string, off: string) {
	const next: ThemeName = currentTheme() === 'dark' ? 'light' : 'dark';
	document.documentElement.classList.toggle('dark', next === 'dark');
	localStorage.setItem('theme', next);
	if (status) status.textContent = next === 'dark' ? on : off;
	return next;
}

function initTerminal(status: HTMLElement | null) {
	const root = document.querySelector<HTMLElement>('[data-terminal]');
	if (!root) return;

	const bundle = JSON.parse(root.dataset.terminal || '{}') as {
		prompt: string;
		themeOn: string;
		themeOff: string;
		unknown: string;
		replies: Record<string, string>;
	};
	const log = root.querySelector<HTMLElement>('[data-log]');
	const form = root.querySelector<HTMLFormElement>('form');
	const input = root.querySelector<HTMLInputElement>('input');
	if (!log || !form || !input) return;

	const history: string[] = [];
	let cursor = 0;

	const write = (text: string, kind: 'cmd' | 'out' | 'err') => {
		const line = document.createElement('p');
		line.className = `${kind} whitespace-pre-wrap`;
		line.textContent = text;
		log.append(line);
		log.scrollTop = log.scrollHeight;
	};

	form.addEventListener('submit', (event) => {
		event.preventDefault();
		const raw = input.value;
		const command = raw.trim().toLowerCase();
		input.value = '';
		history.push(raw);
		cursor = history.length;
		write(`${bundle.prompt} ${raw}`, 'cmd');
		if (!command) return;

		const name = COMMANDS[command];
		if (name === 'clear') {
			log.replaceChildren();
			return;
		}
		if (name === 'theme') {
			const next = toggleTheme(status, bundle.themeOn, bundle.themeOff);
			write(next === 'dark' ? bundle.themeOn : bundle.themeOff, 'out');
			return;
		}
		const reply = name ? bundle.replies[name] : undefined;
		write(reply || bundle.unknown, reply ? 'out' : 'err');
	});

	input.addEventListener('keydown', (event) => {
		if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
		event.preventDefault();
		if (event.key === 'ArrowUp' && cursor > 0) {
			cursor -= 1;
			input.value = history[cursor] ?? '';
		}
		if (event.key === 'ArrowDown' && cursor < history.length) {
			cursor += 1;
			input.value = history[cursor] ?? '';
		}
	});
}

function initPalette(status: HTMLElement | null, themeOn: string, themeOff: string) {
	const backdrop = document.querySelector<HTMLElement>('[data-palette]');
	if (!backdrop) return;

	const input = backdrop.querySelector<HTMLInputElement>('input');
	const empty = backdrop.querySelector<HTMLElement>('[data-palette-empty]');
	const items = [...backdrop.querySelectorAll<HTMLElement>('[data-palette-item]')];
	const labels = [...backdrop.querySelectorAll<HTMLElement>('[data-palette-label]')];
	if (!input) return;

	let active = 0;
	let lastFocus: HTMLElement | null = null;

	const visible = () => items.filter((item) => !item.hidden);

	const paint = () => {
		const list = visible();
		if (active >= list.length) active = 0;
		list.forEach((item, index) => item.classList.toggle('is-active', index === active));
		list[active]?.scrollIntoView({ block: 'nearest' });
	};

	const filter = (query: string) => {
		const needle = query.trim().toLowerCase();
		items.forEach((item) => {
			const haystack = (item.dataset.label || '').toLowerCase();
			item.hidden = needle.length > 0 && !haystack.includes(needle);
		});
		labels.forEach((label) => {
			let sibling = label.nextElementSibling;
			let any = false;
			while (sibling && !sibling.hasAttribute('data-palette-label')) {
				if (sibling.hasAttribute('data-palette-item') && !(sibling as HTMLElement).hidden) any = true;
				sibling = sibling.nextElementSibling;
			}
			label.hidden = !any;
		});
		active = 0;
		if (empty) empty.hidden = visible().length > 0;
		paint();
	};

	const close = () => {
		backdrop.hidden = true;
		lastFocus?.focus();
	};

	const open = () => {
		lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		backdrop.hidden = false;
		input.value = '';
		filter('');
		input.focus();
	};

	document.querySelectorAll<HTMLElement>('[data-open-palette]').forEach((button) => {
		button.addEventListener('click', open);
	});

	backdrop.addEventListener('click', (event) => {
		if (event.target === backdrop) close();
	});

	items.forEach((item) => {
		item.addEventListener('click', () => {
			if (item.dataset.action === 'theme') toggleTheme(status, themeOn, themeOff);
			close();
		});
	});

	input.addEventListener('input', () => filter(input.value));

	window.addEventListener(
		'keydown',
		(event) => {
			const isShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
			const isOpen = !backdrop.hidden;
			if (isShortcut) {
				event.preventDefault();
				isOpen ? close() : open();
				return;
			}
			if (!isOpen) return;
			if (event.key === 'Escape') {
				event.preventDefault();
				close();
				return;
			}
			const list = visible();
			if (list.length === 0) return;
			if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
				event.preventDefault();
				active = event.key === 'ArrowDown' ? (active + 1) % list.length : (active - 1 + list.length) % list.length;
				paint();
			}
			if (event.key === 'Enter') {
				event.preventDefault();
				list[active]?.click();
			}
		},
		true,
	);
}

function initMotion() {
	const nodes = [...document.querySelectorAll<HTMLElement>('.reveal')];
	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reduce || !('IntersectionObserver' in window)) {
		nodes.forEach((node) => node.classList.add('is-in'));
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				entry.target.classList.add('is-in');
				observer.unobserve(entry.target);
			});
		},
		{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
	);

	nodes.forEach((node) => observer.observe(node));
}

function initScroll() {
	const nextButton = document.querySelector<HTMLButtonElement>('[data-next]');
	const topButton = document.querySelector<HTMLButtonElement>('[data-top]');
	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth';
	let nextSection: HTMLElement | null = null;
	let frame = 0;

	const update = () => {
		const sections = [...document.querySelectorAll<HTMLElement>('[data-section]')];
		const mark = window.scrollY + 120;
		let index = 0;
		sections.forEach((section, i) => {
			if (section.offsetTop <= mark) index = i;
		});
		nextSection = sections[index + 1] ?? null;
		if (nextButton) nextButton.hidden = !nextSection;
		if (topButton) topButton.hidden = window.scrollY < 480;
	};

	nextButton?.addEventListener('click', () => {
		nextSection?.scrollIntoView({ behavior, block: 'start' });
	});

	topButton?.addEventListener('click', () => {
		window.scrollTo({ top: 0, behavior });
	});

	window.addEventListener(
		'scroll',
		() => {
			if (frame) return;
			frame = requestAnimationFrame(() => {
				update();
				frame = 0;
			});
		},
		{ passive: true },
	);

	update();
}

export function initUi() {
	if (document.documentElement.dataset.uiReady === 'true') return;
	document.documentElement.dataset.uiReady = 'true';

	const terminal = document.querySelector<HTMLElement>('[data-terminal]');
	const bundle = terminal ? (JSON.parse(terminal.dataset.terminal || '{}') as { themeOn?: string; themeOff?: string }) : {};
	const themeOn = bundle.themeOn || 'Dark theme.';
	const themeOff = bundle.themeOff || 'Light theme.';
	const status = document.querySelector<HTMLElement>('[data-theme-status]');

	document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((button) => {
		button.addEventListener('click', () => toggleTheme(status, themeOn, themeOff));
	});

	initTerminal(status);
	initPalette(status, themeOn, themeOff);
	initMotion();
	initScroll();
}
