export type Lang = 'es' | 'en';

export type Visual = 'gate' | 'flow' | 'phone' | 'game';

export interface Project {
	id: string;
	name: string;
	kind: string;
	year?: string;
	summary: string;
	stack: string[];
	href?: string;
	site?: string;
	visual: Visual;
	nodes?: string[];
	visualLabel?: string;
}

export interface Job {
	role: string;
	company: string;
	period: string;
	summary: string;
	href?: string;
	linkLabel?: string;
	current?: boolean;
}

export interface Certificate {
	title: string;
	institution: string;
	year: string;
}

export interface SkillGroup {
	title: string;
	items: string[];
}

export interface FocusArea {
	title: string;
	text: string;
}

export interface SectionLink {
	id: string;
	label: string;
	nav: boolean;
}

export interface Dictionary {
	meta: { title: string; description: string };
	switchHref: string;
	switchShort: string;
	switchAria: string;
	skip: string;
	brand: string;
	navAria: string;
	openPalette: string;
	themeAria: string;
	status: string;
	fullName: string;
	greeting: string;
	role: string;
	lead: string;
	about: string;
	aboutMeta: string;
	explore: string;
	code: string;
	sections: SectionLink[];
	focusTitle: string;
	focusLead: string;
	focus: FocusArea[];
	experienceTitle: string;
	jobs: Job[];
	projectsTitle: string;
	projectsLead: string;
	skillsTitle: string;
	skills: SkillGroup[];
	formationTitle: string;
	educationTitle: string;
	educationPlace: string;
	educationPeriod: string;
	educationDetail: string;
	certsSummary: string;
	certsHint: string;
	certificates: Certificate[];
	profiles: { label: string; href: string }[];
	languagesLabel: string;
	languages: string;
	footerNote: string;
	email: string;
	github: string;
	linkedin: string;
	youtube: string;
	instagram: string;
	site: string;
	nextSection: string;
	backTop: string;
	palette: {
		title: string;
		placeholder: string;
		empty: string;
		sections: string;
		projects: string;
		actions: string;
		theme: string;
		language: string;
		hint: string;
	};
	terminal: {
		label: string;
		prompt: string;
		placeholder: string;
		hint: string;
		inputLabel: string;
		intro: string;
		themeOn: string;
		themeOff: string;
		unknown: string;
		replies: Record<string, string>;
	};
	projects: Project[];
}

const certificatesEs: Certificate[] = [
	{ title: 'Curso de fundamentos de arquitectura de software', institution: 'Código Facilito', year: '2025' },
	{ title: 'Curso de Laravel Profesional', institution: 'Código Facilito', year: '2025' },
	{ title: 'Curso profesional de Git', institution: 'Código Facilito', year: '2025' },
	{ title: 'IBM Cybersecurity Analyst', institution: 'IBM', year: '2024' },
	{ title: 'CICD Conceptos y Ventajas — Bootcamp de DevOps', institution: 'Código Facilito', year: '2024' },
	{ title: 'ISC Python: Programación y Análisis de Datos', institution: 'University of Michigan', year: '2024' },
];

const certificatesEn: Certificate[] = [
	{ title: 'Software Architecture Fundamentals', institution: 'Código Facilito', year: '2025' },
	{ title: 'Professional Laravel', institution: 'Código Facilito', year: '2025' },
	{ title: 'Professional Git', institution: 'Código Facilito', year: '2025' },
	{ title: 'IBM Cybersecurity Analyst', institution: 'IBM', year: '2024' },
	{ title: 'CI/CD Concepts and Advantages — DevOps Bootcamp', institution: 'Código Facilito', year: '2024' },
	{ title: 'ISC Python: Programming and Data Analysis', institution: 'University of Michigan', year: '2024' },
];

const skillsEs: SkillGroup[] = [
	{ title: 'Lenguajes', items: ['Java', 'TypeScript', 'Kotlin', 'Dart', 'Python', 'PHP', 'C++', 'C#', 'Bash'] },
	{ title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'Vue.js', 'Angular', 'React', 'Next.js', 'Tailwind CSS', 'Flutter', 'Astro'] },
	{ title: 'Backend', items: ['.NET', 'Spring Boot', 'Laravel', 'NestJS'] },
	{ title: 'Datos', items: ['MySQL', 'PostgreSQL', 'SQL Server', 'SQLite', 'MongoDB'] },
	{ title: 'Herramientas', items: ['Git', 'GitHub', 'Docker', 'Azure', 'Figma', 'Jira', 'Trello'] },
	{ title: 'Práctica', items: ['Metodologías ágiles', 'Gherkin', 'UX/UI', 'DDD'] },
];

const skillsEn: SkillGroup[] = [
	{ title: 'Languages', items: ['Java', 'TypeScript', 'Kotlin', 'Dart', 'Python', 'PHP', 'C++', 'C#', 'Bash'] },
	{ title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'Vue.js', 'Angular', 'React', 'Next.js', 'Tailwind CSS', 'Flutter', 'Astro'] },
	{ title: 'Backend', items: ['.NET', 'Spring Boot', 'Laravel', 'NestJS'] },
	{ title: 'Data', items: ['MySQL', 'PostgreSQL', 'SQL Server', 'SQLite', 'MongoDB'] },
	{ title: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Azure', 'Figma', 'Jira', 'Trello'] },
	{ title: 'Practice', items: ['Agile', 'Gherkin', 'UX/UI', 'DDD'] },
];

export const content: Record<Lang, Dictionary> = {
	es: {
		meta: {
			title: 'Juan Jesús Calisaya Sánchez · Software Developer',
			description: 'Portafolio de Juan Calisaya, desarrollador full stack y estudiante de Ingeniería de Software en la UPC. Practicante en Santillana.',
		},
		switchHref: '/',
		switchShort: 'EN',
		switchAria: 'Cambiar a inglés',
		skip: 'Saltar al contenido',
		brand: '~/juancali',
		navAria: 'Secciones',
		openPalette: 'Abrir navegación',
		themeAria: 'Cambiar tema',
		status: 'Actualmente en Santillana',
		fullName: 'Juan Jesús Calisaya Sánchez',
		greeting: 'Hola, soy Juan.',
		role: 'Software Developer & Engineering Student.',
		lead: 'Construyo software que funciona bien por dentro y se siente bien por fuera.',
		about: 'Me interesa construir aplicaciones robustas y mantenibles, combinando arquitectura de software, desarrollo full stack y experiencias digitales atractivas.',
		aboutMeta: 'Estudiante de décimo ciclo de Ingeniería de Software en la UPC.',
		explore: 'Explorar proyectos',
		code: 'Código',
		sections: [
			{ id: 'inicio', label: 'Inicio', nav: true },
			{ id: 'enfoque', label: 'Enfoque', nav: false },
			{ id: 'experiencia', label: 'Experiencia', nav: true },
			{ id: 'proyectos', label: 'Proyectos', nav: true },
			{ id: 'conocimientos', label: 'Conocimientos', nav: true },
			{ id: 'formacion', label: 'Formación', nav: false },
		],
		focusTitle: 'Cuatro áreas',
		focusLead: 'Arquitectura, interfaces, sistemas e investigación. El detalle está en cada proyecto, no en una lista infinita.',
		focus: [
			{ title: 'Backend', text: 'Arquitectura, APIs y datos.' },
			{ title: 'Frontend', text: 'Interfaces, interacción y UX.' },
			{ title: 'Sistemas', text: 'Git, contenedores y despliegue.' },
			{ title: 'Investigación', text: 'Realidad virtual y seguridad.' },
		],
		experienceTitle: 'Experiencia',
		jobs: [
			{
				role: 'Practicante Full Stack',
				company: 'Santillana',
				period: '2025 — actualidad',
				summary: 'Prácticas de desarrollo full stack en un entorno empresarial.',
				href: 'https://digital.santillana.com.pe/',
				linkLabel: 'Santillana',
				current: true,
			},
			{
				role: 'Practicante preprofesional de desarrollo web',
				company: 'Neonhousled',
				period: 'Experiencia anterior',
				summary: 'Desarrollé y mantuve funcionalidades fullstack para Contigo Voy utilizando Next.js y Laravel. Apoyé en la gestión del equipo en un entorno preprofesional usando Trello y GitHub bajo metodología ágil.',
				href: 'https://centropsicologicocontigovoy.com/',
				linkLabel: 'Contigo Voy',
			},
		],
		projectsTitle: 'Proyectos',
		projectsLead: 'El esquema de cada tarjeta describe el sistema: no está ahí para decorar.',
		skillsTitle: 'Conocimientos',
		skills: skillsEs,
		formationTitle: 'Formación',
		educationTitle: 'Ingeniería de Software',
		educationPlace: 'Universidad Peruana de Ciencias Aplicadas (UPC)',
		educationPeriod: '2021 — actualidad',
		educationDetail: 'Décimo ciclo',
		certsSummary: 'Certificados',
		certsHint: 'Seis credenciales. Ábrelas si quieres el detalle.',
		certificates: certificatesEs,
		profiles: [
			{ label: 'Coursera', href: 'https://www.coursera.org/user/1c86baa482ce4585bb78f0312bbbe895' },
			{ label: 'Código Facilito', href: 'https://codigofacilito.com/usuarios/juancalijesus' },
		],
		languagesLabel: 'Idiomas',
		languages: 'Español nativo · Inglés B1',
		footerNote: 'La terminal es opcional y no ejecuta comandos del sistema. Un reclutador puede leer toda la página sin escribir nada.',
		email: 'juancalijesus@gmail.com',
		github: 'https://github.com/JuanCali999',
		linkedin: 'https://www.linkedin.com/in/juanjes%C3%BAscalisayasanchez/',
		youtube: 'https://www.youtube.com/@Juan_Cali',
		instagram: 'https://www.instagram.com/juancalijesus/',
		site: 'Sitio',
		nextSection: 'Siguiente sección',
		backTop: 'Volver arriba',
		palette: {
			title: 'Navegación rápida',
			placeholder: 'Buscar secciones, proyectos o acciones',
			empty: 'Sin resultados',
			sections: 'Secciones',
			projects: 'Proyectos',
			actions: 'Acciones',
			theme: 'Cambiar tema',
			language: 'English',
			hint: '↑↓ navegar · Enter abrir · Esc cerrar',
		},
		terminal: {
			label: 'Terminal simulada',
			prompt: 'juan@portfolio:~$',
			placeholder: 'help',
			hint: 'whoami · projects · skills · experience · theme · clear',
			inputLabel: 'Comando',
			intro: 'juan@portfolio:~$ whoami\nJuan Jesús Calisaya Sánchez\nFull Stack Developer\nUPC · 10.º ciclo\nSantillana · 2025 — actualidad',
			themeOn: 'Tema oscuro.',
			themeOff: 'Tema claro.',
			unknown: 'Ese comando no existe. Escribe help. Esto no es una shell del sistema.',
			replies: {
				help: 'Terminal simulada. No ejecuta comandos del sistema.\n\nwhoami        perfil\nprojects      proyectos\nskills        conocimientos\nexperience    experiencia\ntheme         cambiar tema\nclear         limpiar\nhelp          esta ayuda',
				whoami: 'Juan Jesús Calisaya Sánchez\nFull Stack Developer\nUPC · 10.º ciclo\nSantillana · 2025 — actualidad\nIntereses: arquitectura, UI/UX, frontend',
				projects: 'GateVR       tesis, Unity 6 y Quest 3\nParkeoYa     Next.js, Java y ESP32\nFitSense     app Flutter\nEcoMovil     Angular y Java\nParkingNow   Android\nRuedaRent    alquiler de vehículos\nPoout        juego 2D en C++',
				skills: 'Lenguajes    Java, TypeScript, Kotlin, Dart, Python, PHP, C++, C#, Bash\nFrontend     Vue, Angular, React, Next.js, Astro, Flutter\nBackend      .NET, Spring Boot, Laravel, NestJS\nDatos        MySQL, PostgreSQL, SQL Server, SQLite, MongoDB\nHerramientas Git, Docker, Azure, Figma',
				experience: 'Santillana     Practicante Full Stack     2025 — actualidad\nNeonhousled    Desarrollo web             experiencia anterior\nUPC            Ingeniería de Software     10.º ciclo',
			},
		},
		projects: [
			{
				id: 'gatevr',
				name: 'GateVR',
				kind: 'Tesis · realidad virtual',
				year: '2026',
				summary: 'Aplicación de realidad virtual para aprender circuitos lógicos, hecha como tesis en la UPC. Recorre teoría, práctica, simulación y retroalimentación en Meta Quest 3. La lógica de las compuertas está en C#, separada de Unity.',
				stack: ['Unity 6', 'C#', 'OpenXR', 'Quest 3'],
				href: 'https://github.com/GateVR-Project/Logic_Circuits_VR',
				visual: 'gate',
			},
			{
				id: 'parkeoya',
				name: 'ParkeoYa',
				kind: 'Estacionamiento',
				year: '2025',
				summary: 'Plataforma para gestionar y reservar estacionamiento. El frontend está en Next.js y el backend en Java. Un servidor edge en Python recibe el estado de los sensores ESP32 y lo reenvía a la nube.',
				stack: ['Next.js', 'TypeScript', 'Java', 'Python', 'ESP32'],
				href: 'https://github.com/Lorem-Ipsum-UPC',
				site: 'https://parkeoya.vercel.app',
				visual: 'flow',
				nodes: ['ESP32', 'Edge', 'API'],
			},
			{
				id: 'fitsense',
				name: 'FitSense',
				kind: 'Aplicación móvil',
				year: '2025',
				summary: 'Aplicación móvil en Flutter, con servicios en Java y un chat en JavaScript.',
				stack: ['Flutter', 'Dart', 'Java', 'JavaScript'],
				href: 'https://github.com/FitSense-Emergentes-14653',
				visual: 'phone',
				visualLabel: 'FitSense',
			},
			{
				id: 'ecomovil',
				name: 'EcoMovil',
				kind: 'Aplicación web',
				year: '2024',
				summary: 'Aplicación web de movilidad sostenible. El frontend está en Angular, el backend en Java y las pruebas de aceptación en Gherkin.',
				stack: ['Angular', 'TypeScript', 'Java', 'Gherkin'],
				href: 'https://github.com/Open-Source-SW56-Group-2-EcoMovil',
				visual: 'flow',
				nodes: ['Angular', 'Java', 'Gherkin'],
			},
			{
				id: 'parkingnow',
				name: 'ParkingNow',
				kind: 'Aplicación Android',
				year: '2025',
				summary: 'Aplicación Android del proyecto ParkingNow. Interfaz con Kotlin, Jetpack Compose y Flutter; datos locales en SQLite.',
				stack: ['Kotlin', 'Jetpack Compose', 'Flutter', 'SQLite'],
				href: 'https://github.com/G3-UPC-CC238-346-ParkingNow',
				visual: 'phone',
				visualLabel: 'ParkingNow',
			},
			{
				id: 'ruedarent',
				name: 'RuedaRent',
				kind: 'Aplicación web',
				year: '2024',
				summary: 'Plataforma web para el alquiler de vehículos. Interfaz en Vue y API en .NET, con MySQL.',
				stack: ['Vue', 'JavaScript', '.NET', 'MySQL'],
				href: 'https://github.com/upc-pre-202401-si720-si91-Ruedarent',
				visual: 'flow',
				nodes: ['Vue', '.NET', 'MySQL'],
			},
			{
				id: 'poout',
				name: 'Poout',
				kind: 'Videojuego 2D',
				year: '2022',
				summary: 'Juego de plataformas en C++. El jugador recolecta monedas, esquiva enemigos y avanza por varios niveles con sprites y colisiones.',
				stack: ['C++'],
				href: 'https://github.com/JuanCali999/JuegoTF',
				visual: 'game',
			},
		],
	},
	en: {
		meta: {
			title: 'Juan Jesús Calisaya Sánchez · Software Developer',
			description: 'Portfolio of Juan Calisaya, full-stack developer and Software Engineering student at UPC. Intern at Santillana.',
		},
		switchHref: '/es',
		switchShort: 'ES',
		switchAria: 'Switch to Spanish',
		skip: 'Skip to content',
		brand: '~/juancali',
		navAria: 'Sections',
		openPalette: 'Open navigation',
		themeAria: 'Toggle theme',
		status: 'Currently at Santillana',
		fullName: 'Juan Jesús Calisaya Sánchez',
		greeting: "Hi, I'm Juan.",
		role: 'Software Developer & Engineering Student.',
		lead: 'I build software that works well on the inside and feels right on the outside.',
		about: 'I want to build robust, maintainable applications, combining software architecture, full-stack development, and compelling digital experiences.',
		aboutMeta: 'Tenth-semester Software Engineering student at UPC.',
		explore: 'Explore projects',
		code: 'Code',
		sections: [
			{ id: 'inicio', label: 'Home', nav: true },
			{ id: 'enfoque', label: 'Focus', nav: false },
			{ id: 'experiencia', label: 'Experience', nav: true },
			{ id: 'proyectos', label: 'Projects', nav: true },
			{ id: 'conocimientos', label: 'Skills', nav: true },
			{ id: 'formacion', label: 'Education', nav: false },
		],
		focusTitle: 'Four areas',
		focusLead: 'Architecture, interfaces, systems, and research. The detail lives in each project, not in an endless list.',
		focus: [
			{ title: 'Backend', text: 'Architecture, APIs, and data.' },
			{ title: 'Frontend', text: 'Interfaces, interaction, and UX.' },
			{ title: 'Systems', text: 'Git, containers, and delivery.' },
			{ title: 'Research', text: 'Virtual reality and security.' },
		],
		experienceTitle: 'Experience',
		jobs: [
			{
				role: 'Full Stack Intern',
				company: 'Santillana',
				period: '2025 — present',
				summary: 'Full-stack development internship in a business setting.',
				href: 'https://www.santillana.com/',
				linkLabel: 'Santillana',
				current: true,
			},
			{
				role: 'Pre-professional web developer intern',
				company: 'Neonhousled',
				period: 'Earlier role',
				summary: 'Developed and maintained fullstack functionalities for Contigo Voy with Next.js and Laravel. Supported team management in a pre-professional environment using Trello and GitHub under agile methodology.',
				href: 'https://centropsicologicocontigovoy.com/',
				linkLabel: 'Contigo Voy',
			},
		],
		projectsTitle: 'Projects',
		projectsLead: 'The diagram on each card describes the system. It is not there as decoration.',
		skillsTitle: 'Skills',
		skills: skillsEn,
		formationTitle: 'Education',
		educationTitle: 'Software Engineering',
		educationPlace: 'Universidad Peruana de Ciencias Aplicadas (UPC)',
		educationPeriod: '2021 — present',
		educationDetail: '10th semester',
		certsSummary: 'Certificates',
		certsHint: 'Six credentials. Open the list for the detail.',
		certificates: certificatesEn,
		profiles: [
			{ label: 'Coursera', href: 'https://www.coursera.org/user/1c86baa482ce4585bb78f0312bbbe895' },
			{ label: 'Código Facilito', href: 'https://codigofacilito.com/usuarios/juancalijesus' },
		],
		languagesLabel: 'Languages',
		languages: 'Spanish native · English B1',
		footerNote: 'The terminal is optional and does not run system commands. A recruiter can read the whole page without typing.',
		email: 'juancalijesus@gmail.com',
		github: 'https://github.com/JuanCali999',
		linkedin: 'https://www.linkedin.com/in/juanjes%C3%BAscalisayasanchez/',
		youtube: 'https://www.youtube.com/@Juan_Cali',
		instagram: 'https://www.instagram.com/juancalijesus/',
		site: 'Site',
		nextSection: 'Next section',
		backTop: 'Back to top',
		palette: {
			title: 'Quick navigation',
			placeholder: 'Search sections, projects, or actions',
			empty: 'No results',
			sections: 'Sections',
			projects: 'Projects',
			actions: 'Actions',
			theme: 'Toggle theme',
			language: 'Español',
			hint: '↑↓ move · Enter open · Esc close',
		},
		terminal: {
			label: 'Simulated terminal',
			prompt: 'juan@portfolio:~$',
			placeholder: 'help',
			hint: 'whoami · projects · skills · experience · theme · clear',
			inputLabel: 'Command',
			intro: "juan@portfolio:~$ whoami\nJuan Jesús Calisaya Sánchez\nFull Stack Developer\nUPC · 10th semester\nSantillana · 2025 — present",
			themeOn: 'Dark theme.',
			themeOff: 'Light theme.',
			unknown: 'That command does not exist. Type help. This is not a system shell.',
			replies: {
				help: 'Simulated terminal. It does not run system commands.\n\nwhoami        profile\nprojects      projects\nskills        skills\nexperience    experience\ntheme         toggle theme\nclear         clear the screen\nhelp          this help',
				whoami: 'Juan Jesús Calisaya Sánchez\nFull Stack Developer\nUPC · 10th semester\nSantillana · 2025 — present\nInterests: architecture, UI/UX, frontend',
				projects: 'GateVR       thesis, Unity 6 and Quest 3\nParkeoYa     Next.js, Java and ESP32\nFitSense     Flutter app\nEcoMovil     Angular and Java\nParkingNow   Android\nRuedaRent    vehicle rental\nPoout        2D game in C++',
				skills: 'Languages    Java, TypeScript, Kotlin, Dart, Python, PHP, C++, C#, Bash\nFrontend     Vue, Angular, React, Next.js, Astro, Flutter\nBackend      .NET, Spring Boot, Laravel, NestJS\nData         MySQL, PostgreSQL, SQL Server, SQLite, MongoDB\nTools        Git, Docker, Azure, Figma',
				experience: 'Santillana     Full Stack Intern          2025 — present\nNeonhousled    Web development            earlier role\nUPC            Software Engineering       10th semester',
			},
		},
		projects: [
			{
				id: 'gatevr',
				name: 'GateVR',
				kind: 'Thesis · virtual reality',
				year: '2026',
				summary: 'Virtual reality app for learning logic circuits, built as a thesis at UPC. It walks through theory, practice, simulation, and feedback on Meta Quest 3. Gate logic lives in C#, separate from Unity.',
				stack: ['Unity 6', 'C#', 'OpenXR', 'Quest 3'],
				href: 'https://github.com/GateVR-Project/Logic_Circuits_VR',
				visual: 'gate',
			},
			{
				id: 'parkeoya',
				name: 'ParkeoYa',
				kind: 'Parking',
				year: '2025',
				summary: 'Platform for managing and booking parking spaces. The frontend is Next.js and the backend is Java. A Python edge server takes status from ESP32 sensors and forwards it to the cloud.',
				stack: ['Next.js', 'TypeScript', 'Java', 'Python', 'ESP32'],
				href: 'https://github.com/Lorem-Ipsum-UPC',
				site: 'https://parkeoya.vercel.app',
				visual: 'flow',
				nodes: ['ESP32', 'Edge', 'API'],
			},
			{
				id: 'fitsense',
				name: 'FitSense',
				kind: 'Mobile app',
				year: '2025',
				summary: 'Flutter mobile app, with Java services and a chat written in JavaScript.',
				stack: ['Flutter', 'Dart', 'Java', 'JavaScript'],
				href: 'https://github.com/FitSense-Emergentes-14653',
				visual: 'phone',
				visualLabel: 'FitSense',
			},
			{
				id: 'ecomovil',
				name: 'EcoMovil',
				kind: 'Web application',
				year: '2024',
				summary: 'Web app for sustainable mobility. The frontend is Angular, the backend is Java, and the acceptance tests are written in Gherkin.',
				stack: ['Angular', 'TypeScript', 'Java', 'Gherkin'],
				href: 'https://github.com/Open-Source-SW56-Group-2-EcoMovil',
				visual: 'flow',
				nodes: ['Angular', 'Java', 'Gherkin'],
			},
			{
				id: 'parkingnow',
				name: 'ParkingNow',
				kind: 'Android application',
				year: '2025',
				summary: 'Android app for the ParkingNow project. UI in Kotlin, Jetpack Compose, and Flutter, with local data in SQLite.',
				stack: ['Kotlin', 'Jetpack Compose', 'Flutter', 'SQLite'],
				href: 'https://github.com/G3-UPC-CC238-346-ParkingNow',
				visual: 'phone',
				visualLabel: 'ParkingNow',
			},
			{
				id: 'ruedarent',
				name: 'RuedaRent',
				kind: 'Web application',
				year: '2024',
				summary: 'Web platform for vehicle rental. Vue interface and .NET API, with MySQL.',
				stack: ['Vue', 'JavaScript', '.NET', 'MySQL'],
				href: 'https://github.com/upc-pre-202401-si720-si91-Ruedarent',
				visual: 'flow',
				nodes: ['Vue', '.NET', 'MySQL'],
			},
			{
				id: 'poout',
				name: 'Poout',
				kind: '2D game',
				year: '2022',
				summary: 'Platform game in C++. The player collects coins, avoids enemies, and moves through levels with sprites and collision.',
				stack: ['C++'],
				href: 'https://github.com/JuanCali999/JuegoTF',
				visual: 'game',
			},
		],
	},
};
