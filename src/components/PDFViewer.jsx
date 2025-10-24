import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import reportFile from "../assets/reports/maersk-q2-2025-report.pdf";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const DEFAULT_TERMS = ["Gain on sale of non-current assets"];
const DEFAULT_COLOR = "#facc15";

export default function PDFViewer({
  highlight,
  pageNumber = 1,
  file = reportFile,
  className = "",
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const spans = container.querySelectorAll("span");
    spans.forEach((span) => {
      span.style.backgroundColor = "";
      span.removeAttribute("data-highlighted");
    });

    if (!highlight?.active) return;

    const termsInput = highlight?.terms ?? DEFAULT_TERMS;
    const terms = (Array.isArray(termsInput) ? termsInput : [termsInput]).filter(
      Boolean
    );
    if (!terms.length) return;

    const color = highlight?.color ?? DEFAULT_COLOR;

    spans.forEach((span) => {
      const text = span.textContent?.trim().toLowerCase();
      if (!text) return;

      const matched = terms.some((term) =>
        text.includes(term.toLowerCase())
      );

      if (matched) {
        span.style.backgroundColor = color;
        span.setAttribute("data-highlighted", "true");
      }
    });
  }, [highlight, pageNumber, file]);

  return (
    <div ref={containerRef} className={`pdf-viewer ${className}`}>
      <Document file={file}>
        <Page pageNumber={pageNumber} scale={1.2} renderAnnotationLayer={false} />
      </Document>
    </div>
  );
}

PDFViewer.propTypes = {
  highlight: PropTypes.shape({
    active: PropTypes.bool,
    terms: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.arrayOf(PropTypes.string),
    ]),
    color: PropTypes.string,
  }),
  pageNumber: PropTypes.number,
  file: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  className: PropTypes.string,
};

PDFViewer.defaultProps = {
  highlight: undefined,
  pageNumber: 1,
  file: reportFile,
  className: "",
};
