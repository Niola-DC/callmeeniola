import { whatIDo } from "../content";

export default function WhatIDo() {
  return (
    <section className="section" id="do" aria-label="What I do">
      <div className="wrap grid">
        <p className="runhead reveal">
          <span>§ 03</span>
          <b>What I Do</b>
        </p>

        <div className="do-grid reveal">
          {whatIDo.map((cell) => (
            <div className="do-cell" data-cursor="link" key={cell.key}>
              <span className="do-num">{cell.key}</span>
              <h3>{cell.title}</h3>
              <p>{cell.body}</p>
              <p className="tech">
                {cell.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
