"use client";
import React, { useEffect, useRef, useState } from "react";

type Supported = {
  mimeType: string;
  fileExt: string;
};

function pickBestMime(): Supported {
  // Try best → fallback chain
  const candidates: Supported[] = [
    { mimeType: "video/webm;codecs=vp9,opus", fileExt: "webm" },
    { mimeType: "video/webm;codecs=vp8,opus", fileExt: "webm" },
    { mimeType: "video/webm", fileExt: "webm" },
    // Some Safari builds support mp4 (H.264/AAC) for MediaRecorder
    { mimeType: "video/mp4", fileExt: "mp4" },
  ];
  for (const c of candidates) {
    if (typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported?.(c.mimeType)) {
      return c;
    }
  }
  // Last resort (most Chromium/Firefox work with this)
  return { mimeType: "video/webm", fileExt: "webm" };
}

export default function RecorderPage() {
  const previewRef = useRef<HTMLVideoElement>(null);     // live camera preview
  const playbackRef = useRef<HTMLVideoElement>(null);     // recorded clip preview
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [isRecording, setIsRecording] = useState(false);
  const [blobURL, setBlobURL] = useState<string | null>(null);
  const [fileExt, setFileExt] = useState<Supported["fileExt"]>("webm");
  const [mimeType, setMimeType] = useState<Supported["mimeType"]>("video/webm");

  // Clean up tracks & object URLs on unmount
  useEffect(() => {
    return () => {
      stopTracks();
      if (blobURL) URL.revokeObjectURL(blobURL);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopTracks = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (previewRef.current) previewRef.current.srcObject = null;
  };

  const startRecording = async () => {
    try {
      // choose a supported container/codec
      const picked = pickBestMime();
      setMimeType(picked.mimeType);
      setFileExt(picked.fileExt);

      // ask for camera+mic
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      streamRef.current = stream;

      // show live preview
      if (previewRef.current) {
        previewRef.current.srcObject = stream;
        await previewRef.current.play().catch(() => {});
      }

      // prepare recorder
      chunksRef.current = [];
      const rec = new MediaRecorder(stream, { mimeType: picked.mimeType });
      recorderRef.current = rec;

      rec.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };

      rec.onstop = () => {
        // build the file blob
        const blob = new Blob(chunksRef.current, { type: picked.mimeType });
        chunksRef.current = [];

        // release previous URL if any
        if (blobURL) URL.revokeObjectURL(blobURL);

        const url = URL.createObjectURL(blob);
        setBlobURL(url);

        // show the recorded clip in the playback video
        if (playbackRef.current) {
          playbackRef.current.src = url;
          playbackRef.current.load();
        }

        // stop camera preview
        stopTracks();
      };

      rec.start(); // start recording!
      setIsRecording(true);
    } catch (err) {
      console.error("Failed to start recording:", err);
      alert("Could not access camera/microphone.");
    }
  };

  const stopRecording = () => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const downloadManually = () => {
    if (!blobURL) return;
    const a = document.createElement("a");
    a.href = blobURL;
    a.download = `my-video-${Date.now()}.${fileExt}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // keep blobURL for replay; if you want to free memory after download:
    // URL.revokeObjectURL(blobURL); setBlobURL(null);
  };

  return (
    <div style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>🎥 Public Video Recorder Demo</h1>

      <section style={{ display: "grid", gap: 12 }}>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Live preview</div>
          <video
            ref={previewRef}
            autoPlay
            muted
            playsInline
            style={{ width: "100%", maxHeight: 320, background: "#000", borderRadius: 8 }}
          />
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {!isRecording ? (
            <button
              onClick={startRecording}
              style={{ padding: "10px 14px", borderRadius: 8, background: "#16a34a", color: "#fff", border: 0 }}
            >
              Start Recording
            </button>
          ) : (
            <button
              onClick={stopRecording}
              style={{ padding: "10px 14px", borderRadius: 8, background: "#dc2626", color: "#fff", border: 0 }}
            >
              Stop Recording
            </button>
          )}

          <button
            onClick={downloadManually}
            disabled={!blobURL}
            style={{
              padding: "10px 14px",
              borderRadius: 8,
              background: blobURL ? "#2563eb" : "#93c5fd",
              color: "#fff",
              border: 0,
              cursor: blobURL ? "pointer" : "not-allowed",
            }}
          >
            Download Recorded Video
          </button>
        </div>

        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Recorded clip preview</div>
          <video
            ref={playbackRef}
            controls
            playsInline
            style={{ width: "100%", maxHeight: 360, background: "#111", borderRadius: 8 }}
          />
        </div>

        <div style={{ marginTop: 8 }}>
          <div style={{ fontWeight: 600 }}>Blob URL (publicly visible):</div>
          {blobURL ? (
            <a href={blobURL} target="_blank" rel="noreferrer" style={{ color: "#2563eb", wordBreak: "break-all" }}>
              {blobURL}
            </a>
          ) : (
            <div style={{ color: "#6b7280" }}>— no recording yet —</div>
          )}
        </div>

        <div style={{ marginTop: 8, fontSize: 14, color: "#374151" }}>
          <div>Chosen MIME: <code>{mimeType}</code></div>
          <div>File extension: <code>.{fileExt}</code></div>
        </div>
      </section>
    </div>
  );
}
