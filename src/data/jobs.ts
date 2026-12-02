export type Job = {
    id: string;
    company: string;
    role: string;
    start: Date;
    end: Date;
    row: 0 | 1;
    stack: string[];
    highlights: string[];
};

export const jobs: Job[] = [
    {
        id: "icarus",
        company: "Icarus Tech",
        role: "Software Engineer Intern",
        start: new Date(2019, 3),
        end: new Date(2020, 10),
        row: 0,
        stack: ["Angular", "Ionic", "TypeScript"],
        highlights: [
            "Worked on 3 client projects at a consultancy, including a large international web platform.",
            "Built layouts that closely matched the designs.",
            "Started a React Native e-commerce app on my own.",
        ],
    },
    {
        id: "vek",
        company: "Vek",
        role: "Programmer II",
        start: new Date(2020, 11),
        end: new Date(2021, 10),
        row: 0,
        stack: ["Angular", "TypeScript", "REST"],
        highlights: [
            "Built new features and interfaces for a web platform.",
        ],
    },
    {
        id: "agrosatelite",
        company: "Agrosatélite",
        role: "Junior Developer",
        start: new Date(2021, 11),
        end: new Date(2022, 5),
        row: 0,
        stack: ["Angular", "TypeScript", "REST"],
        highlights: [
            "Built features and interfaces for a geospatial web app used in agribusiness.",
        ],
    },
    {
        id: "interconnect",
        company: "InterConnect IoT",
        role: "Co-founder, Frontend & Operations",
        start: new Date(2023, 2),
        end: new Date(2024, 2),
        row: 1,
        stack: ["Angular", "Figma"],
        highlights: [
            "Designed the prototypes in Figma and built the Angular frontend for software that connects lab analyzers to lab systems.",
            "Helped take the product to around 20 lab clients.",
            "Ran client communication and operations until I sold my share.",
        ],
    },
    {
        id: "neoprospecta",
        company: "Neoprospecta",
        role: "Frontend Developer",
        start: new Date(2023, 3),
        end: new Date(2025, 0),
        row: 0,
        stack: ["Angular", "TypeScript", "D3.js", "Cypress"],
        highlights: [
            "Built features for a quality-management platform used by food and industrial clients.",
            "Maintained the D3.js charts on client dashboards.",
            "Wrote Cypress E2E tests and reviewed teammates' code.",
        ],
    },
];