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



inputRef  →  choose file
    ↓
URL.createObjectURL(file)
    ↓
videoUrl (state)
    ↓
<video src={videoUrl} ref={videoRef} 
    ↓
videoRef.current.duration  → total video duration  → setDuration()
videoRef.current.currentTime  → current playing time → setProgress()
