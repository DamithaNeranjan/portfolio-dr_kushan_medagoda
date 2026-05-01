import React from "react";
import {motion} from "framer-motion";
import {Card, CardContent} from "./components/ui/card";
import {Badge} from "./components/ui/badge";
import {
    Award,
    BookOpen,
    CalendarDays,
    Globe2,
    Mail,
    Microscope,
    Phone,
    Stethoscope,
    Users,
} from "lucide-react";

import profileImage from "./assets/profile.jpg";

const focusAreas = [
    "Gerontology",
    "Metabolic Health",
    "Autonomic Function",
    "Clinical Physiology",
];

const publications = [
    {
        title: "Metabolic health and gastric motility research",
        note: "Recent work relevant to lifestyle and cardiometabolic health.",
    },
    {
        title: "COVID-19 ocular manifestation publications",
        note: "Clinical observations and case-based academic output.",
    },
    {
        title: "Diabetes burden research in Sri Lanka",
        note: "Population health research with national relevance.",
    },
    {
        title: "Clinical physiology and autonomic function studies",
        note: "Physiology-focused research with teaching relevance.",
    },
];

const timeline = [
    {
        year: "2003",
        text: "Early clinical publication in toxicology-related neurology.",
    },
    {
        year: "2008",
        text: "Broader internal medicine and infection-related research.",
    },
    {
        year: "2013",
        text: "Population-based diabetes research in Sri Lanka.",
    },
    {
        year: "2019",
        text: "Teaching Excellence Award from the Faculty of Medicine.",
    },
    {
        year: "2020",
        text: "Recognized as a Fellow of the Ceylon College of Physicians.",
    },
];

const sections = [
    {
        icon: Microscope,
        title: "Research",
        text: "Clinical physiology, gerontology, and non-communicable disease research.",
    },
    {
        icon: BookOpen,
        title: "Publications",
        text: "Peer-reviewed articles, case reports, and interdisciplinary clinical work.",
    },
    {
        icon: Users,
        title: "Teaching",
        text: "Medical student teaching and academic mentorship.",
    },
    {
        icon: Award,
        title: "Recognition",
        text: "Teaching excellence and physician-academic leadership.",
    },
];

const containerVariants = {
    hidden: {opacity: 0},
    show: {
        opacity: 1,
        transition: {staggerChildren: 0.08},
    },
};

const itemVariants = {
    hidden: {y: 18, opacity: 0},
    show: {y: 0, opacity: 1},
};

export default function App() {
    return (
        <div
            className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(226,245,255,0.95),_white_38%,_#f8fafc_100%)] text-slate-900">
            <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 lg:px-10">
                <header
                    className="mb-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-white/75 px-6 py-4 shadow-sm backdrop-blur">
                    <div>
                        <h1 className="text-lg font-semibold">
                            Dr. Kushan Medagoda
                        </h1>

                        <p className="text-sm text-slate-500">
                            Academic • Clinical • Research
                        </p>
                    </div>

                    <div className="hidden gap-6 text-sm text-slate-600 md:flex">
                        <a href="#about" className="hover:text-sky-700">
                            About
                        </a>

                        <a href="#research" className="hover:text-sky-700">
                            Research
                        </a>

                        <a href="#publications" className="hover:text-sky-700">
                            Publications
                        </a>
                    </div>
                </header>

                <motion.section
                    initial="hidden"
                    animate="show"
                    variants={containerVariants}
                    className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white/90 shadow-xl"
                >
                    <div className="grid gap-8 p-6 md:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10 lg:p-10">
                        {/* LEFT SIDE */}
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-col justify-center"
                        >
                            <div className="flex flex-wrap gap-2">
                                <Badge className="rounded-full px-3 py-1 text-xs">
                                    Medical Portfolio
                                </Badge>

                                <Badge
                                    variant="secondary"
                                    className="rounded-full px-3 py-1 text-xs"
                                >
                                    Academic • Clinical • Teaching
                                </Badge>
                            </div>

                            <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-4xl">
                                Prof. Kushan Medagoda
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-justify text-slate-700">
                                Professor of Physiology and Consultant Physician with
                                expertise in medical education, clinical physiology,
                                non-communicable diseases, and population health research
                                in Sri Lanka.
                            </p>

                            <div className="mt-5 space-y-4">
                                <InfoBlock
                                    label="Education"
                                    value="MBBS • MD • MRCP (UK)"
                                />

                                <InfoBlock
                                    label="Institution"
                                    value="Faculty of Medicine, University of Kelaniya"
                                />
                            </div>

                            <div className="mt-6 grid gap-3 sm:grid-cols-3">
                                <MiniStat
                                    icon={Globe2}
                                    label="Location"
                                    value="Sri Lanka"
                                />

                                <MiniStat
                                    icon={Stethoscope}
                                    label="Role"
                                    value="Consultant Physician"
                                />

                                <MiniStat
                                    icon={Users}
                                    label="Focus"
                                    value="Medical Educator"
                                />
                            </div>
                        </motion.div>

                        {/* RIGHT SIDE */}
                        <motion.div
                            variants={itemVariants}
                            className="flex items-center"
                        >
                            <Card
                                className="w-full overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                                <div className="grid md:grid-cols-[240px_1fr]">
                                    {/* IMAGE */}
                                    <div className="relative h-[300px] overflow-hidden">
                                        <img
                                            src={profileImage}
                                            alt="Dr. Kushan Medagoda"
                                            className="h-full w-full object-cover object-center"
                                        />

                                        <div
                                            className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent"/>
                                    </div>

                                    {/* CONTENT */}
                                    <CardContent className="flex flex-col justify-center space-y-6 p-7">
                                        <div>
                                            <p className="text-xs uppercase tracking-[0.24em] text-slate-600">
                                                Academic Medical Profile
                                            </p>

                                            <h3 className="mt-3 text-3xl font-semibold text-slate-900">
                                                Dr. Kushan Medagoda
                                            </h3>

                                            <p className="mt-4 text-sm text-justify leading-7 text-slate-600">
                                                Dr. Kushan Medagoda is a Sri Lankan academic and
                                                consultant physician serving as Professor of
                                                Physiology at the Faculty of Medicine,
                                                University of Kelaniya. His work integrates
                                                medical education, clinical practice, and
                                                research with particular focus on physiology,
                                                metabolic health, gerontology, and
                                                non-communicable diseases.
                                            </p>
                                        </div>
                                    </CardContent>
                                </div>
                                <div className="space-y-2 p-4">
                                    <p className="text-sm font-semibold text-slate-900 mb-4">
                                        Core Interests
                                    </p>

                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {focusAreas.map((tag) => (
                                            <Badge
                                                key={tag}
                                                variant="secondary"
                                                className="rounded-full px-3 py-1 text-xs"
                                            >
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2 m-4">
                                    <ContactCard
                                        icon={Mail}
                                        label="Email"
                                        value="kushan@kln.ac.lk"
                                    />

                                    <ContactCard
                                        icon={Phone}
                                        label="Contact"
                                        value="Official institutional contact"
                                    />
                                </div>
                            </Card>
                        </motion.div>
                    </div>
                </motion.section>

                {/* ABOUT */}
                <section id="about" className="mt-16 ">
                    <SectionHeadingFullRow
                        eyebrow="About"
                        title="Professional profile"
                        subtitle="An academic and clinical profile highlighting Professor Kushan Medagoda’s contributions to medical education, clinical physiology, and healthcare research in Sri Lanka. The portfolio presents a concise overview of his professional background, research interests, academic milestones, and selected scholarly work in a clear and modern format."
                    />

                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                        {sections.map((item) => (
                            <Card
                                key={item.title}
                                className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div
                                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                                    <item.icon className="h-6 w-6"/>
                                </div>

                                <h3 className="mt-5 text-xl font-semibold">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                    {item.text}
                                </p>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* TIMELINE + PUBLICATIONS */}
                <section
                    id="research"
                    className="mt-20 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]"
                >
                    {/* TIMELINE */}
                    <div>
                        <SectionHeading
                            eyebrow="Career"
                            title="Selected milestones"
                            subtitle="A concise academic and professional timeline."
                        />

                        <div className="space-y-4">
                            {timeline.map((item) => (
                                <Card
                                    key={item.year}
                                    className="rounded-2xl border border-slate-200 bg-white/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <CardContent className="flex items-start gap-4 p-5">
                                        <div className="rounded-full bg-sky-100 p-3">
                                            <CalendarDays className="h-5 w-5 text-sky-700"/>
                                        </div>

                                        <div>
                                            <p className="text-sm font-semibold text-sky-700">
                                                {item.year}
                                            </p>

                                            <p className="mt-1 text-sm leading-6 text-slate-700">
                                                {item.text}
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* PUBLICATIONS */}
                    <div id="publications">
                        <SectionHeading
                            eyebrow="Publications"
                            title="Selected publication themes"
                            subtitle="Representative areas of research and academic contribution."
                        />

                        <div className="space-y-4">
                            {publications.map((pub) => (
                                <Card
                                    key={pub.title}
                                    className="rounded-2xl border border-slate-200 bg-white/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <CardContent className="p-5">
                                        <div className="flex items-start gap-4">
                                            <div className="rounded-full bg-sky-100 p-3">
                                                <BookOpen className="h-5 w-5 text-sky-700"/>
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-slate-900">
                                                    {pub.title}
                                                </h3>

                                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                                    {pub.note}
                                                </p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/*/!* CONTACT *!/*/}
                {/*<section id="contact" className="mt-20 mb-8">*/}
                {/*    <Card*/}
                {/*        className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-900 to-sky-900 text-white shadow-xl">*/}
                {/*        <CardContent className="grid gap-8 p-8 md:grid-cols-[1.1fr_0.9fr] md:items-center md:p-10">*/}
                {/*            <div>*/}
                {/*                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-200">*/}
                {/*                    Contact*/}
                {/*                </p>*/}

                {/*                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">*/}
                {/*                    Professional contact and profile summary*/}
                {/*                </h2>*/}

                {/*                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 md:text-base">*/}
                {/*                    Contact details and institutional profile information*/}
                {/*                    presented in a dedicated section for a cleaner and*/}
                {/*                    more professional layout.*/}
                {/*                </p>*/}
                {/*            </div>*/}

                {/*            <div*/}
                {/*                className="grid gap-3 rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur">*/}
                {/*                <ContactRow*/}
                {/*                    icon={Mail}*/}
                {/*                    label="Email"*/}
                {/*                    value="kushan@kln.ac.lk"*/}
                {/*                />*/}

                {/*                <ContactRow*/}
                {/*                    icon={Phone}*/}
                {/*                    label="Phone"*/}
                {/*                    value="Official institutional contact"*/}
                {/*                />*/}

                {/*                <ContactRow*/}
                {/*                    icon={Globe2}*/}
                {/*                    label="Country"*/}
                {/*                    value="Sri Lanka"*/}
                {/*                />*/}
                {/*            </div>*/}
                {/*        </CardContent>*/}
                {/*    </Card>*/}
                {/*</section>*/}
            </div>
        </div>
    );
}

/* SECTION HEADING */
function SectionHeading({eyebrow, title, subtitle}) {
    return (
        <div className="mb-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                {eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                {title}
            </h2>

            <p className="mt-3 text-base leading-7 text-slate-600">
                {subtitle}
            </p>
        </div>
    );
}

function SectionHeadingFullRow({eyebrow, title, subtitle}) {
    return (
        <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                {eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                {title}
            </h2>

            <p className="mt-3 text-justify leading-7 text-slate-600">
                {subtitle}
            </p>
        </div>
    );
}

/* MINI STATS */
function MiniStat({icon: Icon, label, value}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500">
                <Icon className="h-4 w-4"/>

                <span className="text-xs font-semibold uppercase tracking-wide">
          {label}
        </span>
            </div>

            <p className="mt-2 text-sm font-medium text-slate-900">
                {value}
            </p>
        </div>
    );
}

/* INFO BLOCK */
function InfoBlock({label, value}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {label}
            </p>

            <p className="mt-2 text-sm font-medium leading-4 text-slate-900">
                {value}
            </p>
        </div>
    );
}

/* CONTACT CARD */
function ContactCard({icon: Icon, label, value}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-500">
                <Icon className="h-4 w-4"/>

                <span className="text-xs font-semibold uppercase tracking-wide">
          {label}
        </span>
            </div>

            <p className="mt-2 text-sm font-medium text-slate-900">
                {value}
            </p>
        </div>
    );
}

/* CONTACT ROW */
function ContactRow({icon: Icon, label, value}) {
    return (
        <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div
                className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                <Icon className="h-4 w-4"/>
            </div>

            <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    {label}
                </p>

                <p className="mt-1 text-sm font-medium text-white">
                    {value}
                </p>
            </div>
        </div>
    );
}