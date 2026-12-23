import type { ReactNode } from "react";

type Story = {
  id: string;
  role: string;
  title: string;
  scope: string;
  situation: string;
  task: string;
  action: string;
  result: ReactNode;
  caveat?: string;
} & ({ job: string; contribution: ReactNode } | { job?: never; contribution?: never });

export function CaseStory(props: Story) {
  const steps = [
    ["상황", props.situation],
    ["과제", props.task],
    ["행동", props.action],
    ["결과", props.result],
  ] as const;
  return (
    <div className="story">
      <h3 id={props.id + "-title"}>{props.role}</h3>
      <h4>{props.title}</h4>
      <p className="scope">
        <b>맡은 역할</b>
        {props.scope}
      </p>
      <dl className="star">
        {steps.map(([label, description]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {description}
              {label === "결과" && props.caveat && <small>{props.caveat}</small>}
            </dd>
          </div>
        ))}
      </dl>
      {props.job && (
        <dl className="future">
          <div>
            <dt>할 수 있는 직무</dt>
            <dd>{props.job}</dd>
          </div>
          <div>
            <dt>회사에 기여할 수 있는 방안</dt>
            <dd>{props.contribution}</dd>
          </div>
        </dl>
      )}
    </div>
  );
}

export function CaseResults({ label, rows }: { label: string; rows: [string, string][] }) {
  return (
    <ul className="case-results" aria-label={label}>
      {rows.map(([condition, outcome]) => (
        <li key={condition}>
          <span>{condition}</span>
          <strong>{outcome}</strong>
        </li>
      ))}
    </ul>
  );
}
