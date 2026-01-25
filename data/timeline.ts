export interface TimelineItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  type: "education" | "work" | "achievement";
  highlights?: string[];
}

export const timelineItems: TimelineItem[] = [
  {
    id: "edu-1",
    title: "B.S. Computer Science, Minor in Data Science",
    organization: "Arizona State University",
    location: "Tempe, AZ",
    startDate: "Aug 2022",
    endDate: "May 2026",
    description:
      "Pursuing Computer Science with a focus on AI/ML and Data Science. Maintaining a 3.95 GPA.",
    type: "education",
    highlights: [
      "3.95 GPA",
      "Data Science Minor",
      "Undergraduate Teaching Assistant at CodeLab",
    ],
  },
  {
    id: "work-1",
    title: "AI/ML and Data Analytics Intern",
    organization: "Bayer AG",
    location: "Pittsburgh, PA",
    startDate: "May 2024",
    endDate: "Present",
    description:
      "Building AI-powered solutions for data access and analytics, including an MCP server serving 1,500+ employees.",
    type: "work",
    highlights: [
      "Built MCP server for 100+ data tables",
      "Serving 1,500+ employees",
      "AI/ML pipeline development",
    ],
  },
  {
    id: "work-2",
    title: "Undergraduate Teaching Assistant",
    organization: "ASU CodeLab",
    location: "Tempe, AZ",
    startDate: "Jan 2023",
    endDate: "Present",
    description:
      "Helping students learn programming fundamentals and guiding them through coding projects.",
    type: "work",
    highlights: [
      "Code reviews and debugging",
      "Office hours and mentoring",
      "Curriculum support",
    ],
  },
  {
    id: "achievement-1",
    title: "2nd Place - TIAA Hackathon",
    organization: "TIAA",
    location: "Virtual",
    startDate: "2023",
    endDate: "2023",
    description:
      "Won 2nd place in two separate TIAA hackathons with innovative AI/ML solutions.",
    type: "achievement",
  },
  {
    id: "activity-1",
    title: "RC Combat Robotics Team Member",
    organization: "ASU Robotics Club",
    location: "Tempe, AZ",
    startDate: "2022",
    endDate: "Present",
    description:
      "Designing and building combat robots for competitions.",
    type: "achievement",
  },
];
