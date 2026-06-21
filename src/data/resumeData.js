export const personalInfo = {
	name: 'Patrycja Zawadzka-Kubeł',
	title: 'Software Engineer',
	summary:
		'Software Engineer with experience in Python, JavaScript, TypeScript, React and modern web technologies. Focused on maintainable and user-friendly applications, REST APIs, internal infrastructure tools and service-oriented integrations. Experienced with security-focused hardware management, Redfish APIs, PKI/TLS certificate workflows, telemetry pipelines, Docker-based environments and AI-assisted development workflows. Strong foundation in C# and .NET.',
	email: 'patrycja.zawadzka95@gmail.com',
	linkedin: 'https://www.linkedin.com/in/patrycja-zawadzka-kube%C5%82-786836217/',
	github: 'https://github.com/patsy005',
}

export const technicalSkills = {
	Languages: ['Python', 'JavaScript', 'TypeScript', 'C#'],
	Backend: ['.NET', 'EntityFramework', 'REST APIs', 'SQL', 'MongoDB', 'Service-Oriented Architecture', 'Microservices'],
	Frontend: ['React', 'Redux', 'React Hooks', 'HTML5', 'SCSS', 'React Native'],
	Tools: ['Docker', 'Git', 'Jira', 'Confluence', 'Figma', 'Windsurf'],
	'Security & Integrations': [
		'Redfish API',
		'PKI',
		'TLS Certificates',
		'Certificate Lifecycle Management',
		'API Validation',
	],
	Testing: ['Unit Testing', 'Integration Testing', 'Reliability Testing'],
	AI: ['Multi-LLM Workflows', 'Prompt Engineering', 'MCP services', 'Spec-driven Development'],
}

export const softSkills = [
	'Collaboration and Teamwork',
	'Creative Problem Solving',
	'Effective Communication',
	'Adaptability and Flexibility',
	'Time Management',
	'Critical Thinking',
	'Empathy and Emotional Intelligence',
]

export const experience = [
	{
		company: 'Dell Technologies',
		period: 'Apr 2025 - Present',
		current: true,
		roles: [
			{
				title: 'Software Engineer',
				period: 'Apr 2026 - Present',
				current: true,
				bullets: [
					'Develop security features for hardware management systems, focused on certificate lifecycle management for embedded management controllers',
					'Integrate Redfish-based APIs and maintain PKI/TLS certificate workflows for secure provisioning, validation and identity verification',
					'Work with backend APIs, technical documentation and security-focused improvements for maintainable application architecture',
					'Onboard and mentor new students into project workflows, Git-based development, Jira processes and internal engineering standards',
					'Leverage AI-assisted development workflows with Windsurf and multiple LLM models to support debugging, refactoring and technical research',
				],
			},
			{
				title: 'Software Engineer Intern',
				period: 'Apr 2025 - Apr 2026',
				current: false,
				bullets: [
					'Developed frontend features for an internal infrastructure and storage management tool using Angular, TypeScript, HTML, SCSS and REST APIs',
					'Wrote and maintained tests to improve reliability, stability and consistency across internal systems',
					'Built a real-time metrics monitoring solution using Telegraf, Prometheus, Grafana and OpenTelemetry for OS and service metrics',
					'Integrated telemetry and backend components with existing services, including API gateway work and service-oriented architecture improvements',
				],
			},
		],
	},
	{
		company: 'Overcast ehf., Iceland',
		period: 'Feb 2024 - Oct 2024',
		current: false,
		roles: [
			{
				title: 'Frontend Developer',
				period: 'Feb 2024 - Oct 2024',
				current: false,
				bullets: [
					'Developed responsive React applications and interactive user interfaces for production web solutions, ensuring optimal performance and user experience',
					'Converted UI/UX designs into accessible and responsive interfaces using React, HTML5 and SCSS',
					'Integrated frontend components with backend services and APIs, ensuring seamless data flow and functionality',
					'Collaborated with cross-functional teams to gather requirements, provide technical insights and deliver high-quality software solutions',
					'Participated in code reviews, debugging and testing to maintain code quality and reliability',
				],
			},
		],
	},
]

export const projects = [
	{
		title: 'Certificate Lifecycle Management',
		description:
			'Security-focused for managing PKI/TLS certificate provisioning, validation and identity verification across embedded hardware management controllers using Redfish-based APIs.',
		tags: ['Python', 'Redfish API', 'PKI/TLS', 'API Development', 'Security'],
	},
	{
		title: 'Real-Time Metrics Monitoring Solution',
		description:
			'End-to-end monitoring solution for real-time OS and service metrics using Telegraf, Prometheus, Grafana and OpenTelemetry, integrated with existing backend services and API gateway.',
		tags: ['Telegraf', 'Prometheus', 'Grafana', 'OpenTelemetry', 'Monitoring'],
	},
	{
		title: 'Internal Infrastructure and Storage Management Tool',
		description:
			'Frontend development for an internal tool using Angular, TypeScript, HTML and SCSS, including test maintenance to improve reliability and stability across internal systems.',
		tags: ['Angular', 'TypeScript', 'HTML', 'SCSS', 'Testing'],
	},
	{
		title: 'Responsive React Applications',
		description:
			'Developed responsive React applications and interactive user interfaces for production web solutions, ensuring optimal performance and user experience.',
		tags: ['React', 'HTML5', 'SCSS', 'Responsive Design', 'UI/UX'],
	},
]

export const education = {
	degree: 'B.Eng. in Computer Science',
	period: '2022 - 2026',
	school: 'National Louis University, Poland',
	specialization: 'Business Application Programming',
}

export const languages = [
	{ name: 'English', level: 'C1' },
	{ name: 'Polish', level: 'Native' },
]
