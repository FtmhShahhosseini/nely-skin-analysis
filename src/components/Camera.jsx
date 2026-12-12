import { useCallback, useEffect, useRef, useState } from 'react';
import { Images, RefreshCw, X, ScanFace, CheckCircle2, AlertCircle } from 'lucide-react';
import './Camera.css';

const TASKS_VERSION = '0.10.14';
const WASM_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${TASKS_VERSION}/wasm`;
const MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

export default function Camera({ onCapture, onBack }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const landmarkerRef = useRef(null);
  const rafRef = useRef(0);
  const lastVideoTimeRef = useRef(-1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [facingMode, setFacingMode] = useState('user');
  const [faceState, setFaceState] = useState('loading');
  const [faceMessage, setFaceMessage] = useState('در حال آماده‌سازی تشخیص چهره...');
  const [faceDetected, setFaceDetected] = useState(false);
  const [isFrontal, setIsFrontal] = useState(false);
  const [faceShape, setFaceShape] = useState('');
  const [detectorReady, setDetectorReady] = useState(false);
  const [streamVersion, setStreamVersion] = useState(0);
  const [capturing, setCapturing] = useState(false);

  const stopCamera = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  }, []);

  const loadFaceDetector = useCallback(async () => {
    try {
      const moduleUrl = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${TASKS_VERSION}/+esm`;
      const vision = await import(/* @vite-ignore */ moduleUrl);
      const fileset = await vision.FilesetResolver.forVisionTasks(WASM_URL);
      let landmarker;
      try {
        landmarker = await vision.FaceLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: MODEL_URL, delegate: 'GPU' },
          runningMode: 'VIDEO', numFaces: 1,
          outputFaceBlendshapes: false,
          outputFacialTransformationMatrixes: false,
        });
      } catch {
        landmarker = await vision.FaceLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: MODEL_URL, delegate: 'CPU' },
          runningMode: 'VIDEO', numFaces: 1,
          outputFaceBlendshapes: false,
          outputFacialTransformationMatrixes: false,
        });
      }
      landmarkerRef.current = landmarker;
      setDetectorReady(true);
      return true;
    } catch (e) {
      console.warn('Face landmark model unavailable; camera will use manual framing.', e);
      setDetectorReady(false);
      setFaceState('manual');
      setFaceMessage('تشخیص خودکار در دسترس نیست؛ صورت را وسط کادر قرار بده.');
      return false;
    }
  }, []);

  const startCamera = useCallback(async (mode = facingMode) => {
    setError(''); setLoading(true); setFaceState('loading'); setFaceMessage('در حال فعال‌سازی دوربین...');
    stopCamera();
    try {
      if (!window.isSecureContext) throw new Error('برای استفاده از دوربین، سایت باید با HTTPS یا localhost باز شود.');
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('مرورگر از دسترسی به دوربین پشتیبانی نمی‌کند.');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: mode }, width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setStreamVersion(v => v + 1);
      setLoading(false);
      if (!landmarkerRef.current) await loadFaceDetector();
      if (landmarkerRef.current) setFaceMessage('صورتت رو روبه‌روی دوربین و داخل کادر قرار بده.');
    } catch (e) {
      setLoading(false);
      if (e.name === 'NotAllowedError') setError('دسترسی دوربین داده نشد. مجوز دوربین را در تنظیمات مرورگر فعال کن.');
      else if (e.name === 'NotFoundError') setError('دوربینی روی دستگاه پیدا نشد. می‌توانی از گالری عکس انتخاب کنی.');
      else if (e.name === 'NotReadableError') setError('دوربین در برنامه دیگری در حال استفاده است.');
      else setError(e.message || 'فعال‌سازی دوربین ناموفق بود.');
      setFaceState('manual');
    }
  }, [facingMode, loadFaceDetector, stopCamera]);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
      landmarkerRef.current?.close?.();
    };
  // The camera is intentionally started once when this isolated screen mounts.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!detectorReady || !videoRef.current || !streamRef.current) return;
    let active = true;
    const detect = () => {
      if (!active) return;
      const video = videoRef.current;
      if (video?.readyState >= 2 && video.currentTime !== lastVideoTimeRef.current) {
        lastVideoTimeRef.current = video.currentTime;
        try {
          const result = landmarkerRef.current?.detectForVideo(video, performance.now());
          const landmarks = result?.faceLandmarks?.[0];
          if (!landmarks) {
            setFaceDetected(false); setIsFrontal(false); setFaceState('missing');
            setFaceMessage('چهره‌ای پیدا نشد؛ روبه‌روی دوربین قرار بگیر.');
          } else {
            const leftEye = landmarks[33];
            const rightEye = landmarks[263];
            const nose = landmarks[1];
            const chin = landmarks[152];
            const cheekLeft = landmarks[234];
            const cheekRight = landmarks[454];
            const forehead = landmarks[10];
            const faceRatio = Math.abs(cheekRight.x - cheekLeft.x) / Math.max(.001, Math.abs(chin.y - forehead.y));
            setFaceShape(faceRatio > .76 ? 'گرد' : faceRatio < .65 ? 'کشیده' : 'بیضی');
            const eyeDistance = Math.max(.001, Math.abs(rightEye.x - leftEye.x));
            const eyeMid = (leftEye.x + rightEye.x) / 2;
            const yaw = (nose.x - eyeMid) / eyeDistance;
            const eyeMidY = (leftEye.y + rightEye.y) / 2;
            const faceHeight = Math.max(.001, chin.y - eyeMidY);
            const pitch = (nose.y - eyeMidY) / faceHeight;
            const minX = Math.min(...landmarks.map(p => p.x));
            const maxX = Math.max(...landmarks.map(p => p.x));
            const minY = Math.min(...landmarks.map(p => p.y));
            const maxY = Math.max(...landmarks.map(p => p.y));
            const centered = minX > .06 && maxX < .94 && minY > .035 && maxY < .97 && Math.abs((minX + maxX) / 2 - .5) < .16;
            const frontal = Math.abs(yaw) < .13 && pitch > .23 && pitch < .68;
            setFaceDetected(true); setIsFrontal(centered && frontal);
            if (!centered) { setFaceState('offcenter'); setFaceMessage('کمی به مرکز کادر نزدیک‌تر شو.'); }
            else if (Math.abs(yaw) >= .13) { setFaceState('turn'); setFaceMessage(yaw > 0 ? 'صورتت رو کمی به سمت چپ برگردون تا روبه‌رو بشی.' : 'صورتت رو کمی به سمت راست برگردون تا روبه‌رو بشی.'); }
            else if (pitch <= .23 || pitch >= .68) { setFaceState('tilt'); setFaceMessage('سرت رو صاف نگه دار و مستقیم به دوربین نگاه کن.'); }
            else { setFaceState('ready'); setFaceMessage('عالیه! چهره در کادر و روبه‌رو قرار داره.'); }
          }
        } catch { /* transient frame; continue */ }
      }
      rafRef.current = requestAnimationFrame(detect);
    };
    rafRef.current = requestAnimationFrame(detect);
    return () => { active = false; cancelAnimationFrame(rafRef.current); };
  }, [detectorReady, streamVersion]);

  const switchCamera = async () => {
    const next = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(next);
    await startCamera(next);
  };

  const capture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState < 2) { setError('تصویر دوربین هنوز آماده نیست.'); return; }
    if (detectorReady && (!faceDetected || !isFrontal)) { setError('برای ثبت عکس، ابتدا صورت را روبه‌رو و داخل کادر قرار بده.'); return; }
    setCapturing(true);
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (facingMode === 'user') { ctx.translate(canvas.width, 0); ctx.scale(-1, 1); }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(blob => {
      setCapturing(false);
      if (!blob) { setError('ثبت عکس ناموفق بود.'); return; }
      const file = new File([blob], `skin-scan-${Date.now()}.jpg`, { type: 'image/jpeg', lastModified: Date.now() });
      stopCamera();
      onCapture?.(file);
    }, 'image/jpeg', .94);
  };

  const chooseFile = event => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError('لطفاً یک فایل تصویری انتخاب کن.'); return; }
    stopCamera(); onCapture?.(file);
  };

  const statusClass = faceState === 'ready' ? 'ready' : faceState === 'loading' ? 'checking' : 'warning';

  return <main className="camera-room" dir="rtl">
    <video ref={videoRef} className="camera-live-video" autoPlay muted playsInline />
    <div className="camera-vignette"/>
    <header className="camera-room-header"><button onClick={()=>{stopCamera();onBack?.()}} aria-label="بازگشت"><X/></button><div className="camera-instruction">فقط صورت — نزدیک بایست — چند ثانیه ثابت بمون</div></header>
    <div className="camera-top-hint">{detectorReady ? 'صورتت رو داخل کادر قرار بده و مستقیم به دوربین نگاه کن' : 'صورتت رو داخل کادر قرار بده و مستقیم به دوربین نگاه کن'}</div>
    <div className={`camera-oval ${statusClass}`}><span className="camera-oval-inner"/><span className="camera-focus-dot"/></div>
    <div className={`face-status ${statusClass}`}><span className="face-status-icon">{faceState==='ready'?<CheckCircle2 size={18}/>:faceState==='missing'?<AlertCircle size={18}/>:<ScanFace size={18}/>}</span>{faceMessage}</div>
    {faceDetected && detectorReady && <div className="face-shape-chip">فرم تقریبی صورت: {faceShape}</div>}
    {error && <div className="camera-room-error">{error}</div>}
    <canvas ref={canvasRef} hidden/>
    <section className="camera-controls">
      <label className="camera-tool"><input type="file" accept="image/*" onChange={chooseFile}/><Images/><b>گالری</b></label>
      <button className="camera-shutter" onClick={capture} disabled={loading||capturing||(detectorReady&&!isFrontal)} aria-label="ثبت عکس"><span/></button>
      <button className="camera-tool" onClick={switchCamera} disabled={loading}><RefreshCw/><b>چرخش دوربین</b></button>
    </section>
    <div className="camera-privacy"><span>عکس‌ها کاملاً خصوصی و امن هستند</span><span className="privacy-lock">▣</span></div>
    {loading && <div className="camera-loading"><span className="camera-spinner"/>در حال آماده‌سازی دوربین...</div>}
    <div className="camera-desktop-tools"><button onClick={switchCamera}><RefreshCw size={17}/> تغییر دوربین</button><label><Images size={17}/> انتخاب تصویر<input type="file" accept="image/*" onChange={chooseFile}/></label></div>
  </main>;
}
