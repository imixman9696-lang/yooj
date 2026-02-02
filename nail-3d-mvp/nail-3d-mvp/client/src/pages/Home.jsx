import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();

  return (
    <div>
      <h1 style={{ margin: "12px 0" }}>손톱 3D 추출 MVP</h1>
      <p style={{ color: "#444", lineHeight: 1.5 }}>
        웹에서 사진을 찍고 → 배경을 제거한 손톱 형태를 추출한 뒤 → 3D로 만드는 파이프라인을 만들 거야.
      </p>

      <button
        onClick={() => nav("/capture")}
        style={{
          marginTop: 16,
          width: "100%",
          padding: "14px 12px",
          borderRadius: 12,
          border: "1px solid #ddd",
          background: "#111",
          color: "white",
          fontWeight: 700,
          cursor: "pointer"
        }}
      >
        사진 촬영 시작
      </button>

      <div style={{ marginTop: 16, fontSize: 13, color: "#666" }}>
        * 모바일 브라우저(크롬/사파리)에서 카메라 권한을 허용해야 함
      </div>
    </div>
  );
}
