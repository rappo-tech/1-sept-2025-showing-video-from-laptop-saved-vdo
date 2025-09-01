'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

const VideoPlayer: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  //bacsicallly showing the vdo 
  const inputRef = useRef<HTMLInputElement>(null);
  //for vdo fileName
  const [progress, setProgress] = useState(0);
  //for actual real time:vdo
  const [duration, setDuration] = useState(0);
  //total duration of your vdo
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  //get  the url from inputRef and put it into this videoUrl
  const [isPlaying, setIsPlaying] = useState(false);
//to just showing 




  // Clean up URL object to avoid memory leaks
  useEffect(() => {
    return () => {
      if (videoUrl) {
        URL.revokeObjectURL(videoUrl);
      }
    };
  }, [videoUrl]);


  //selct file 
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && videoRef.current) {
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      videoRef.current.src = url;
      videoRef.current.play();
      setIsPlaying(true);
    }
  };


  const openFilePicker = () => {
    inputRef.current?.click();
  };

//changing time as vdo pass by 
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setProgress(videoRef.current.currentTime);
      setDuration(videoRef.current.duration);
    }
  };
//go to vdo by  draging  the progress bar 
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const time = Number(e.target.value);
      videoRef.current.currentTime = time;
      setProgress(time);
    }
  };


// play  and pause   
  const togglePlayPause = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Advanced Video Player</h1>

      <input
        type="file"
        accept="video/*"
        ref={inputRef}
        style={{ display: 'none' }}
        onChange={handleFileSelect}
      />

      <button onClick={openFilePicker}>Choose Video</button>


      <div style={{ marginTop: '10px' }}>
        <video
          ref={videoRef}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={() => {
            if (videoRef.current) {
              setDuration(videoRef.current.duration);
            }
          }}
          style={{ width: '100%', maxHeight: '400px' }}
        >
          Your browser does not support the video tag.
        </video>
      </div>


      <div style={{ marginTop: '10px' }}>
        <input
          type="range"
          min={0}
          max={duration || 100}
          value={progress}
          onChange={handleSeek}
          style={{ width: '100%' }}
        />
        <div>
          {Math.floor(progress)} / {Math.floor(duration)} seconds
        </div>
      </div>


      <button onClick={togglePlayPause}>
        {isPlaying ? 'Pause' : 'Play'}
      </button>

<Link href={'/vdo3'}>
<button>go to vdo2 </button>
</Link>

    </div>
  );
};

export default VideoPlayer;

