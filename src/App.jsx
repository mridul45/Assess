import { useState } from "react";
import PDFViewer from "./components/PDFViewer";
import AnalysisPanel from "./components/AnalysisPanel";
import {
  defaultReport,
  defaultHighlightState,
  highlightTargets,
} from "./config/report";
import "./App.css";

export default function App() {
  const [highlight, setHighlight] = useState(defaultHighlightState);
  const [pageNumber, setPageNumber] = useState(defaultReport.highlight.page);

  const handleReferenceClick = (targetId) => {
    const target = highlightTargets.find((item) => item.id === targetId);
    if (!target) return;

    setHighlight((prev) => {
      const isSameTargetActive = prev.id === targetId && prev.active;
      if (isSameTargetActive) {
        setPageNumber(defaultReport.highlight.page);
        return { ...prev, active: false, terms: [], id: null };
      }

      return {
        active: true,
        terms: target.searchTerms ?? target.label,
        color: defaultReport.highlight.color,
        id: targetId,
      };
    });

    if (target.page) {
      setPageNumber(target.page);
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <div className="w-2/3 border-r border-gray-700 overflow-auto">
        <PDFViewer
          highlight={highlight}
          pageNumber={pageNumber}
        />
      </div>
      <div className="w-1/3 overflow-auto">
        <AnalysisPanel
          onRefClick={handleReferenceClick}
          activeTargetId={highlight.id}
          targets={highlightTargets}
        />
      </div>
    </div>
  );
}
