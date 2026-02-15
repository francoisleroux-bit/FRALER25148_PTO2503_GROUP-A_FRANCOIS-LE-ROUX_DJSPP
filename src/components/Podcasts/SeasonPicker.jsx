export default function SeasonPicker({ seasons = [], value = 0, onChange }) {
  return (
    <div className="seasonPicker">
      <label className="seasonLabel">Season</label>

      <select
        className="seasonSelect"
        value={value}
        onChange={(e) => onChange?.(Number(e.target.value))}
      >
        {seasons.length
          ? seasons.map((s, idx) => (
              <option key={s?.id || idx} value={idx}>
                {s?.title ? s.title : `Season ${s?.seasonNumber ?? idx + 1}`}
              </option>
            ))
          : [0].map((idx) => (
              <option key={idx} value={0}>
                Season 1
              </option>
            ))}
      </select>
    </div>
  );
}
