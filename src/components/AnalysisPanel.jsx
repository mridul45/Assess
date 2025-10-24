import PropTypes from "prop-types";

export default function AnalysisPanel({
  onRefClick,
  activeTargetId,
  targets,
}) {
  const gainOnSaleTarget =
    targets.find((target) => target.id === "gain-on-sale") ?? targets[0];

  const handleInlineReferenceClick = () => {
    if (!gainOnSaleTarget) return;
    onRefClick(gainOnSaleTarget.id);
  };

  return (
    <div className="analysis-panel p-4 text-sm text-gray-200">
      <h2 className="font-semibold text-lg mb-2">Analysis</h2>
      <p>
        No extraordinary or one-off items affecting EBITDA were reported. The
        gain on sale of non-current assets was USD 25 m in Q2 2025,
        significantly lower than USD 208 m in Q2 2024, but these affect EBIT,
        not EBITDA
        <button
          onClick={handleInlineReferenceClick}
          type="button"
          disabled={!gainOnSaleTarget}
          className={`ml-1 underline-offset-2 ${
            gainOnSaleTarget
              ? "text-blue-400 hover:text-blue-300 hover:underline"
              : "cursor-not-allowed text-blue-400/60"
          }`}
        >
          [3]
        </button>
        .
      </p>

      <h2 className="font-semibold text-lg mt-4 mb-2">Findings</h2>
      <ul className="list-disc ml-5">
        {targets.map((target, index) => (
          <li key={target.id} className="mb-1">
            Page {target.page} — {target.label} …{" "}
            <button
              type="button"
              onClick={() => onRefClick(target.id)}
              className={`ml-1 text-blue-400 underline-offset-2 hover:text-blue-300 hover:underline ${
                activeTargetId === target.id ? "font-semibold text-blue-300" : ""
              }`}
            >
              [{index + 1}]
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

AnalysisPanel.propTypes = {
  onRefClick: PropTypes.func.isRequired,
  activeTargetId: PropTypes.string,
  targets: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      page: PropTypes.number.isRequired,
      searchTerms: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.arrayOf(PropTypes.string),
      ]),
    })
  ),
};

AnalysisPanel.defaultProps = {
  activeTargetId: undefined,
  targets: [],
};
