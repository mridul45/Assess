import maerskReport from "../assets/reports/maersk-q2-2025-report.pdf";

export const defaultReport = {
  file: maerskReport,
  title: "Maersk Q2 2025 Report",
  source: "local",
  highlight: {
    page: 15,
    searchText: "Gain on sale of non-current assets",
    color: "#facc15", // amber-400
  },
};

export const highlightTargets = [
  {
    id: "gain-on-sale",
    label: "Gain on sale of non-current assets",
    page: 15,
    searchTerms: "Gain on sale of non-current assets",
  },
  {
    id: "ebitda-increase",
    label: "EBITDA increase driven by operations",
    page: 3,
    searchTerms: "EBITDA increase",
  },
  {
    id: "revenue-rise",
    label: "Rise from revenue and cost control",
    page: 5,
    searchTerms: ["Rise from revenue", "cost control"],
  },
];

export const defaultHighlightState = {
  active: false,
  terms: [],
  color: defaultReport.highlight.color,
  id: null,
};
