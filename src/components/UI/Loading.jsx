/**
 * Skeleton loader for the detail page.
 * @returns {JSX.Element}
 */
export default function Loading() {
  return (
    <div className="container">
      {/* Topbar skeleton spacing */}
      <div style={{ height: 64 }} />

      {/* Hero card skeleton */}
      <div className="card hero">
        <div className="cover skel" />

        <div>
          <div
            className="skel"
            style={{ height: 54, width: "70%", marginTop: 6 }}
          />
          <div
            className="skel"
            style={{ height: 18, width: "92%", marginTop: 14 }}
          />
          <div
            className="skel"
            style={{ height: 18, width: "88%", marginTop: 10 }}
          />

          <div className="metaGrid" style={{ marginTop: 22 }}>
            <div>
              <div className="skel" style={{ height: 12, width: 90 }} />
              <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                <div
                  className="skel"
                  style={{ height: 32, width: 110, borderRadius: 999 }}
                />
                <div
                  className="skel"
                  style={{ height: 32, width: 110, borderRadius: 999 }}
                />
                <div
                  className="skel"
                  style={{ height: 32, width: 110, borderRadius: 999 }}
                />
              </div>
            </div>

            <div>
              <div className="skel" style={{ height: 12, width: 120 }} />
              <div
                className="skel"
                style={{ height: 18, width: 180, marginTop: 12 }}
              />
            </div>

            <div>
              <div className="skel" style={{ height: 12, width: 140 }} />
              <div
                className="skel"
                style={{ height: 18, width: 130, marginTop: 12 }}
              />
            </div>

            <div>
              <div className="skel" style={{ height: 12, width: 140 }} />
              <div
                className="skel"
                style={{ height: 18, width: 150, marginTop: 12 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Episodes skeleton */}
      <div className="sectionTitleRow">
        <div
          className="skel"
          style={{ height: 34, width: 220, borderRadius: 10 }}
        />
        <div
          className="skel"
          style={{ height: 46, width: 180, borderRadius: 12 }}
        />
      </div>

      <div className="episodes">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card epCard">
            <div className="epIcon skel" />
            <div style={{ flex: 1 }}>
              <div className="skel" style={{ height: 22, width: "70%" }} />
              <div
                className="skel"
                style={{ height: 16, width: "92%", marginTop: 10 }}
              />
              <div
                className="skel"
                style={{ height: 16, width: "85%", marginTop: 8 }}
              />
              <div
                className="skel"
                style={{ height: 14, width: 220, marginTop: 12 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
