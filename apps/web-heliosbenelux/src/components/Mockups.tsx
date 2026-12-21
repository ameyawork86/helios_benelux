import { Check, Clock, IconSpark } from "./Icons";

type Mock = { title: string; rows: string[]; note: string };

/**
 * Small product-style illustrations for each service (decorative: the service copy carries the meaning).
 * They animate in when their card is revealed (.is-in on an ancestor).
 */
export function ServiceMock({ kind, mock }: { kind: string; mock: Mock }) {
  return (
    <div className={`mock mock--${kind}`} aria-hidden="true">
      <div className="mock__bar">
        <span className="mock__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mock__title">{mock.title}</span>
      </div>
      <div className="mock__body">{renderBody(kind, mock)}</div>
      <p className="mock__note">
        <Clock size={16} />
        {mock.note}
      </p>
    </div>
  );
}

function renderBody(kind: string, mock: Mock) {
  switch (kind) {
    case "team":
      return (
        <ul className="mock-team">
          {mock.rows.map((row, i) => (
            <li key={row} className={i === 0 ? "is-lead" : undefined} style={{ "--i": i } as React.CSSProperties}>
              <span className="mock-team__avatar" />
              <span className="mock-team__label">{row}</span>
              <span className="mock-team__status" />
            </li>
          ))}
        </ul>
      );
    case "advice": {
      const [gateway, ...services] = mock.rows;
      return (
        <div className="mock-arch">
          <span className="mock-arch__node mock-arch__node--top">{gateway}</span>
          <svg className="mock-arch__lines" viewBox="0 0 300 60" preserveAspectRatio="none">
            <path d="M150 0 V20 M50 40 V20 H250 V40 M150 20 V40" />
          </svg>
          <div className="mock-arch__row">
            {services.map((s, i) => (
              <span key={s} className="mock-arch__node" style={{ "--i": i } as React.CSSProperties}>
                {s}
              </span>
            ))}
          </div>
        </div>
      );
    }
    case "ai": {
      const [question, ...regions] = mock.rows;
      const widths = [82, 58, 71];
      return (
        <div className="mock-ai">
          <p className="mock-ai__question">{question}</p>
          <div className="mock-ai__answer">
            <span className="mock-ai__badge">
              <IconSpark size={16} />
            </span>
            <ul className="mock-ai__bars">
              {regions.map((r, i) => (
                <li key={r} style={{ "--w": `${widths[i % widths.length]}%`, "--i": i } as React.CSSProperties}>
                  <span>{r}</span>
                  <i />
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    }
    default:
      return (
        <ol className="mock-plan">
          {mock.rows.map((row, i) => (
            <li key={row} className={i < 2 ? "is-done" : i === 2 ? "is-active" : undefined} style={{ "--i": i } as React.CSSProperties}>
              <span className="mock-plan__dot">{i < 2 ? <Check size={14} /> : null}</span>
              {row}
            </li>
          ))}
        </ol>
      );
  }
}
