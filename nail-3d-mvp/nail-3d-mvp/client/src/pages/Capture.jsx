import { useEffect, useRef, useState } from "react";
import axios from "axios";

function dataUrlToBlob(dataUrl) {
  const [meta, b64] = dataUrl.split(",");
  const mime = meta.match(/data:(.*);base64/)?.[1] || "image/png";
  const bytes = atob(b64);
  const arr = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

export default function Capture() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [shot, setShot] = useState(null); // dataURL
  const [status, setStatus] = useState("");

  // 카메라 시작
  useEffect(() => {
    let mounted = true;

    async function startCamera() {
      try {
        setStatus("카메라 켜는 중...");
        const s = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" }, // 후면 카메라 우선
          audio: false,
        });
        if (!mounted) return;

        setStream(s);
        if (videoRef.current) {
          videoRef.current.srcObject = s;
          await videoRef.current.play();
        }
        setStatus("");
      } catch (e) {
        console.error(e);
        setStatus("카메라 접근 실패: 브라우저 권한/https 여부를 확인해줘");
      }
    }

    startCamera();

    return () => {
      mounted = false;
      // 언마운트 시 카메라 끄기
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 사진 찍기
  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const w = video.videoWidth;
    const h = video.videoHeight;

    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, w, h);

    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    setShot(dataUrl);
  };

  const retake = () => setShot(null);

  // 서버 업로드(placeholder)
  const upload = async () => {
    if (!shot) return;
    try {
      setStatus("업로드 중...");
      const blob = dataUrlToBlob(shot);
      const file = new File([blob], "capture.jpg", { type: blob.type });

      const form = new FormData();
      form.append("image", file);

      // 서버 주소는 나중에 맞춰줄게. 일단 8000 포트 기준.
      const res = await axios.post("http://localhost:8000/api/upload", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setStatus(`업로드 완료: ${JSON.stringify(res.data)}`);
    } catch (e) {
      console.error(e);
      setStatus("업로드 실패: 서버가 켜져있는지/주소가 맞는지 확인해줘");
    }
  };

  return (
    <div>
      <h2 style={{ margin: "12px 0" }}>사진 촬영</h2>

      {status && (
        <div style={{ padding: 10, border: "1px solid #eee", borderRadius: 10, background: "#fafafa", color: "#333" }}>
          {status}
        </div>
      )}

      {!shot ? (
        <>
          <div style={{ marginTop: 12, borderRadius: 16, overflow: "hidden", border: "1px solid #eee" }}>
            <video ref={videoRef} playsInline muted style={{ width: "100%", display: "block" }} />
          </div>

          <button
            onClick={takePhoto}
            style={{
              marginTop: 12,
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
            촬영하기
          </button>

          <canvas ref={canvasRef} style={{ display: "none" }} />
        </>
      ) : (
        <>
          <div style={{ marginTop: 12, borderRadius: 16, overflow: "hidden", border: "1px solid #eee" }}>
            <img src={shot} alt="captured" style={{ width: "100%", display: "block" }} />
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            <button
              onClick={retake}
              style={{
                flex: 1,
                padding: "14px 12px",
                borderRadius: 12,
                border: "1px solid #ddd",
                background: "white",
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              다시찍기
            </button>
            <button
              onClick={upload}
              style={{
                flex: 1,
                padding: "14px 12px",
                borderRadius: 12,
                border: "1px solid #ddd",
                background: "#111",
                color: "white",
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              서버로 업로드
            </button>
          </div>

          <div style={{ marginTop: 12, fontSize: 13, color: "#666", lineHeight: 1.5 }}>
            다음 단계: 서버에서 배경 제거 → 손톱 마스크 추출 → 3D 피팅/재구성
          </div>
        </>
      )}
    </div>
  );
}
