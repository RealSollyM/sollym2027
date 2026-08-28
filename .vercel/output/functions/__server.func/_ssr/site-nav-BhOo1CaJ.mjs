import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Menu, t as X } from "../_libs/lucide-react.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-nav-BhOo1CaJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var site = {
	name: "Solly Motsoane",
	handle: "RealSollyM",
	title: "Lead Technical Engineer",
	headline: "Accomplished Technical Lead Engineer · SaaS & Business Automation Architect",
	location: "Pretoria, South Africa",
	locationDetail: "Soshanguve · Moretele, North West",
	email: "solly@motsoane.com",
	phone: "0765207876",
	phoneDisplay: "+27 76 520 7876",
	phoneHref: "tel:+27765207876",
	whatsapp: "https://wa.me/27765207876",
	portrait: "/images/solly.jpg",
	summary: "Full-stack systems engineer with more than twenty years of shipping software across web, mobile, and desktop. I turn business problems into products — from insurance and hospitality platforms to the companies I founded.",
	quote: "I've built and scaled platforms supporting millions in revenue, automated client workflows, and enabled non-technical business leaders to launch new products.",
	now: "Building BareSocial & TenancyVibe",
	stats: [
		{
			value: "20+",
			label: "Years building software"
		},
		{
			value: "120+",
			label: "Projects through MOGEN"
		},
		{
			value: "11",
			label: "Engineers mentored"
		},
		{
			value: "50+",
			label: "Clients served"
		}
	],
	socials: [
		{
			label: "LinkedIn",
			href: "https://www.linkedin.com/in/RealSollyM"
		},
		{
			label: "GitHub",
			href: "https://github.com/RealSollyM"
		},
		{
			label: "X",
			href: "https://x.com/RealSollyM"
		},
		{
			label: "MOGEN",
			href: "https://www.mogen.co.za"
		}
	]
};
var about = {
	paragraphs: [
		"I am a Senior Software Developer and systems architect with over twenty years of programming across languages and stacks. Today I lead technical direction at MOGEN Pty Ltd, the digital studio I founded — analysing new stacks, writing product requirements and feature analysis, then proving them with a POC the rest of the team can build on.",
		"Before that I was Tech Lead at Telesure Investment Holdings, after a promotion from Senior Software Developer. Earlier I spent five years as the sole developer across a compensation and investment platform at Global ASP, and I architected the .NET rewrite of Diversified Technologies' hospitality SaaS — including Tsogo Sun's Digishare media portal.",
		"I also co-founded MINE Trading & Projects, a group spanning software, SMME administration, media production, and Down2Earth Health & Spa. I write fiction, make photographs, and I want to start a coding club in my area for upcoming developers."
	],
	practices: [
		"Software architecture",
		"Photography",
		"Novels & poetry",
		"Mentorship"
	]
};
var stack = [
	"C#",
	"TypeScript",
	"Dart",
	"Angular",
	"React",
	"Next.js",
	"Flutter",
	"ASP.NET",
	"SQL Server",
	"Astro",
	"Tailwind",
	"Supabase",
	"PHP",
	"WordPress"
];
var projects = [
	{
		slug: "baresocial",
		name: "BareSocial",
		year: "2025",
		role: "Lead Developer · MOGEN",
		summary: "A social platform for communities that mainstream networks do not serve. Built as the product layer of BareBliss, with live streaming, membership, and a custom timeline.",
		image: "/images/baresocial.jpg",
		href: "https://social.barebliss.co.za",
		tags: [
			"Social",
			"Astro",
			"Multi-tenant"
		],
		featured: true
	},
	{
		slug: "tenancyvibe",
		name: "TenancyVibe",
		year: "2025",
		role: "Lead Developer · MOGEN",
		summary: "A multi-tenancy CRM that customises per industry and per tenancy. Currently shipping a Tenant Type module for two client deployments with different feature sets.",
		image: "/images/tenancyvibe.jpg",
		tags: [
			"SaaS",
			"CRM",
			"TypeScript"
		],
		featured: true
	},
	{
		slug: "afruikana",
		name: "Afruikana Social",
		year: "2019 — Present",
		role: "Founder",
		summary: "A Facebook-like social application geared to people who are pro-Africa — community, culture, and conversation on a platform built from the continent outward.",
		image: "/images/afruikana.jpg",
		href: "https://social.afruikana.co.za",
		tags: ["Social", "Community"],
		featured: true
	},
	{
		slug: "ecompen",
		name: "eCompen Web & Mobile",
		year: "2018 — 2023",
		role: "Senior Software Developer · Global ASP",
		summary: "Client portal for portfolio statements (PHP, MySQL) and a Flutter app that surfaces investment status. Built alongside a C# Web API, ASP.NET/VB.NET, AngularJS, IPP Workflow, MS SQL, and OMNI.",
		image: "/images/ecompen.jpg",
		tags: [
			"Fintech",
			"Flutter",
			"PHP",
			"C#"
		],
		featured: true
	},
	{
		slug: "centricity",
		name: "Centricity Amber & Digishare",
		year: "2013 — 2015",
		role: "Architect · Diversified Technologies",
		summary: "Led the ColdFusion-to-.NET rewrite of a hospitality CX SaaS: guest satisfaction surveys, reputation management, and a document library. Tsogo Sun Digishare sat on top — HD media, licence expiry, collections, and centralised admin.",
		image: "/images/centricity.jpg",
		tags: [
			"SaaS",
			"ASP.NET",
			"SQL Server"
		],
		featured: true
	}
];
var moreProjects = [
	{
		name: "Pandora",
		meta: "Omni SaaS platform · TypeScript"
	},
	{
		name: "Debtor Management App",
		meta: "Personal product · in progress"
	},
	{
		name: "Lead Tracker 3",
		meta: "Conexus · .NET 4, SQL 2012 · team lead & architect"
	},
	{
		name: "Tactix 4",
		meta: "Multi-lingual questionnaire system · drag-and-drop designer"
	},
	{
		name: "DivTech FTP Socket",
		meta: "Custom FTP with REST, FEAT, MLSD and resume"
	},
	{
		name: "Voter Registration Management",
		meta: "Bigradap · lead developer & system architect"
	},
	{
		name: "MOGEN client work",
		meta: "50+ local businesses · web, mobile, brand"
	}
];
var experience = [
	{
		company: "MOGEN Pty Ltd",
		title: "Lead Technical Engineer · Founder",
		dates: "April 2025 — Present",
		location: "Pretoria",
		current: true,
		bullets: [
			"Analyse, research, and develop trending tech stacks for use across the company.",
			"Write the PRD, then a Feature Analysis Report on feasibility in today's landscape. If it holds, ship a POC and technical documentation for other developers.",
			"Lead developer on BareSocial and TenancyVibe.",
			"MOGEN is a web and digital innovation studio for businesses in Maboloka, Soshanguve, and beyond — 120+ projects, 50+ clients."
		]
	},
	{
		company: "Telesure Investment Holdings",
		title: "Tech Lead Developer",
		dates: "September 2023 — March 2025",
		location: "South Africa",
		bullets: ["Joined as Senior Software Developer and was promoted to Tech Lead Developer.", "Technical leadership inside one of South Africa's largest short-term insurance groups."]
	},
	{
		company: "Global ASP Pty Ltd",
		title: "Senior Software Developer",
		dates: "March 2018 — August 2023",
		bullets: [
			"Sole developer across a client system spanning C# Web API, ASP.NET with VB.NET, AngularJS, IPP Workflow, MS SQL, and OMNI.",
			"Owned client-facing WordPress sites, the eCompen Web portal (PHP, MySQL), and eCompen Mobile (Flutter).",
			"Mentored 11 interns who became junior developers — several are now seniors."
		]
	},
	{
		company: "MINE Trading & Projects",
		title: "Co-Founder & Chief Operations Officer",
		dates: "March 2014 — Present",
		current: true,
		bullets: ["Oversee four entities: software (web, online, and Android apps), SMME business administration, media production, and Down2Earth Health & Spa.", "Business administration work includes NPO and Early Childhood Development Centre files for Social Development, Fire, and Land Use."]
	},
	{
		company: "Bigradap Group",
		title: "Software Developer · System Architect",
		dates: "February 2016 — February 2017",
		bullets: [
			"Lead developer and architect of a Voter Registration Management System.",
			"Researched stacks to hit the required functionality at lower cost; wrote workflows, technical manuals, and specifications.",
			"Supervised and mentored junior developers."
		]
	},
	{
		company: "Diversified Technologies",
		title: "Senior Systems Engineer · Architect",
		dates: "March 2013 — August 2015",
		bullets: [
			"Hired to help transition from ColdFusion to ASP.NET. Architected Centricity Amber, the first .NET version of the BizApp CX suite.",
			"Single-handedly built Guest Satisfaction Surveys (CSI) with the IT Director, then extended the modular system into ORM and Document Manager.",
			"Delivered Tsogo Sun Digishare: moderated registration, HD media, licence-aware downloads, collections, HTML5, Bootstrap 3, ASP.NET 4.5, SQL Server 2008 R2."
		]
	}
];
var education = [{
	school: "University of the Witwatersrand",
	detail: "Mathematics, Computer Science"
}, {
	school: "Kwena-Ya-Madiba High School",
	detail: "Soshanguve"
}];
var skillGroups = [
	{
		name: "Languages",
		items: [
			"C#",
			"TypeScript",
			"Dart",
			"PHP",
			"VB.NET",
			"SQL"
		]
	},
	{
		name: "Web & product",
		items: [
			"Angular",
			"React",
			"Next.js",
			"Astro",
			"ASP.NET",
			"Tailwind"
		]
	},
	{
		name: "Mobile & data",
		items: [
			"Flutter",
			"SQL Server",
			"MySQL",
			"Supabase",
			"OMNI"
		]
	},
	{
		name: "Practice",
		items: [
			"System architecture",
			"PRD & FAR",
			"Technical leadership",
			"Mentorship"
		]
	}
];
var writing = [{
	title: "My Name is Nkosi",
	year: "2012",
	press: "Q Unlimited Group",
	summary: "A rural boy comes to the city seeking glamour and money. Through hardship he attains what he always desired, deep inside."
}, {
	title: "As You Like It",
	year: "2015",
	press: "Self",
	summary: "A story shaped by its readers. What happens next is influenced by the comments received. #AYLI"
}];
var testimonials = [{
	quote: "As an in-house developer, Solly demonstrated rare and essential abilities of analyzing a need, assessing the risk and then suggesting development strategies. He has a talent for high speed execution and has a keen attention to detail. He responds promptly to queries and is consistent in his feedback. Due to his diligence, my colleagues and I were able to effectively manage our CRM systems across the business. He has a positive attitude, is forward thinking and inspiring to work with.",
	name: "Varsha Gocharan"
}, {
	quote: "Solly is a sharp guy in our IT department — you give him a task, he tackles it with his eyes closed.",
	name: "Ouma Khumalo"
}];
var nav = [
	{
		href: "/#work",
		label: "Work"
	},
	{
		href: "/#experience",
		label: "Experience"
	},
	{
		href: "/#writing",
		label: "Writing"
	},
	{
		href: "/cv",
		label: "CV"
	},
	{
		href: "/#contact",
		label: "Contact"
	}
];
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,background-color,box-shadow,transform,opacity] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 disabled:pointer-events-none disabled:opacity-50 active:not-disabled:scale-[0.96]", {
	variants: {
		variant: {
			default: "bg-accent text-background hover:bg-accent/90",
			outline: "bg-transparent text-foreground shadow-[0_0_0_1px_rgb(255_255_255_/_0.12)] hover:shadow-[0_0_0_1px_rgb(255_255_255_/_0.22)]",
			ghost: "text-muted hover:text-foreground",
			link: "text-foreground underline-offset-4 hover:underline"
		},
		size: {
			default: "h-11 px-5",
			sm: "h-9 px-3.5 text-xs",
			lg: "h-12 px-6",
			icon: "size-11"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "no-print border-t border-border",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-serif text-xl text-foreground",
				children: site.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					site.title,
					" · ",
					site.location
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted",
				children: [site.socials.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: s.href,
					target: "_blank",
					rel: "noreferrer",
					className: "transition-colors duration-150 hover:text-foreground",
					children: s.label
				}, s.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/cv",
					className: "transition-colors duration-150 hover:text-foreground",
					children: "CV"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 pb-8 text-xs text-muted sm:px-8",
			children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" ",
				site.name,
				". All rights reserved."
			]
		})]
	});
}
function SiteNav() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 12);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = open ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: cn("no-print sticky top-0 z-40 transition-[background-color,box-shadow] duration-200", scrolled ? "bg-background/85 shadow-[0_1px_0_0_rgb(255_255_255_/_0.08)] backdrop-blur-md" : "bg-transparent"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "font-serif text-lg tracking-tight text-foreground",
					children: site.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-8 md:flex",
					"aria-label": "Primary",
					children: nav.map((item) => item.href.startsWith("/cv") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/cv",
						className: "text-sm text-muted transition-colors duration-150 hover:text-foreground",
						children: item.label
					}, item.href) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "text-sm text-muted transition-colors duration-150 hover:text-foreground",
						children: item.label
					}, item.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					className: "md:hidden",
					"aria-label": open ? "Close menu" : "Open menu",
					"aria-expanded": open,
					onClick: () => setOpen((v) => !v),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
				})
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-border bg-background md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex flex-col gap-1 px-5 py-4",
				"aria-label": "Mobile",
				children: nav.map((item) => item.href.startsWith("/cv") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/cv",
					className: "flex min-h-11 items-center text-base text-foreground",
					onClick: () => setOpen(false),
					children: item.label
				}, item.href) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: item.href,
					className: "flex min-h-11 items-center text-base text-foreground",
					onClick: () => setOpen(false),
					children: item.label
				}, item.href))
			})
		}) : null]
	});
}
//#endregion
export { education as a, projects as c, stack as d, testimonials as f, about as i, site as l, SiteFooter as n, experience as o, writing as p, SiteNav as r, moreProjects as s, Button as t, skillGroups as u };
