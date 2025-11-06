import { useMemo, useState } from "react";

type Result = {
  ageDays: string;
  percent: string;
  phase: string;
  direction: string;
};

const months = [
  "янв","фев","мар","апр","май","июн","июл","авг","сен","окт","ноя","дек"
];

function toFixed(n: number, d: number) {
  return n.toFixed(d);
}

function randomResult(decimals: number): Result {
  const age = Math.random() * 29.5306;
  const perc = Math.random() * 100;
  const phases = [
    "Новолуние",
    "Растущая луна",
    "Первая четверть",
    "Между первой четвертью и полнолунием",
    "Полнолуние",
    "Между полнолунием и третьей четвертью",
    "Третья четверть",
    "Между третьей четвертью и новолунием"
  ];
  const phase = phases[Math.floor(Math.random() * phases.length)];
  const direction = age < 14.765 ? "Растущая луна" : "Убывающая луна";
  return {
    ageDays: toFixed(age, decimals),
    percent: toFixed(perc, decimals),
    phase,
    direction
  };
}

export default function App() {
  const now = useMemo(() => new Date(), []);
  const [day, setDay] = useState(now.getDate());
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());
  const [decimals, setDecimals] = useState(1);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState<Result | null>(null);

  function runCalc() {
    if (loading) return;
    setLoading(true);
    setRes(null);
    setProgress(0);
    const start = performance.now();
    const dur = 1400;
    function tick(t: number) {
      const p = Math.min(1, (t - start) / dur);
      setProgress(Math.round(p * 100));
      if (p < 1) requestAnimationFrame(tick);
      else {
        setRes(randomResult(decimals));
        setLoading(false);
      }
    }
    requestAnimationFrame(tick);
  }

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const years = Array.from({ length: 61 }, (_, i) => 1995 + i);

  return (
    <div className="wrap">
      <div className="title">Фаза луны</div>

      <div className="controls">
        <div className="date-block">
          <div className="label">Григорианская дата</div>
          <div className="date-row">
            <select value={day} onChange={e => setDay(Number(e.target.value))}>
              {days.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={month} onChange={e => setMonth(Number(e.target.value))}>
              {months.map((m, i) => <option key={m} value={i}>{m}</option>)}
            </select>
            <select value={year} onChange={e => setYear(Number(e.target.value))}>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </div>

        <div className="prec-block">
          <div className="prec-label">Точность вычисления</div>
          <div className="prec-val">Знаков после запятой: <b>{decimals}</b></div>
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            value={decimals}
            onChange={e => setDecimals(Number(e.target.value))}
          />
        </div>

        <div className="action">
          <button className="btn" onClick={runCalc}>РАССЧИТАТЬ</button>
        </div>
      </div>

      <div className="bar">
        <div className="bar-fill" style={{ width: `${progress}%` }} />
      </div>

      {res ? (
        <div className="results">
          <div className="cell">
            <div className="cell-label">Возраст Луны (дней)</div>
            <div className="cell-value">{res.ageDays}</div>
          </div>
          <div className="cell">
            <div className="cell-label">Возраст луны (процентов от полной)</div>
            <div className="cell-value">{res.percent} %</div>
          </div>
          <div className="cell">
            <div className="cell-label">Фаза луны</div>
            <div className="cell-title">{res.phase}</div>
          </div>
          <div className="cell full">
            <div className="cell-label">Направление</div>
            <div className="dir">{res.direction}</div>
          </div>
        </div>
      ) : (
        <div className="placeholder">{loading ? "Идёт расчёт…" : "Выберите дату, точность и нажмите Рассчитать"}</div>
      )}

      <div className="footer-actions">
        <button className="mini">ССЫЛКА</button>
        <button className="mini">СОХРАНИТЬ</button>
        <button className="mini">ВИДЖЕТ</button>
      </div>
    </div>
  );
}
