import { useState, useRef, useEffect } from "react";
import Songs from "./components/Message.jsx";

const App = () => {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, []);

  const togglePlay = (songUrl, songTitle) => {
    if (currentSong === songTitle) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    } else {
      setCurrentSong(songTitle);
      audioRef.current.src = songUrl;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const The_Items = Songs.map((ele) => {
    const isActive = currentSong === ele.title;

    return (
      <div
        key={ele.title}
        className={`flex items-center justify-center ${
          isActive ? "bg-teal-800" : "bg-blue-700"
        } m-4 p-4 px-6 rounded-lg text-white transition-all duration-300`}
      >
        <button onClick={() => togglePlay(ele.url, ele.title)}>
          <i
            className={`fa-solid cursor-pointer ${isPlaying && currentSong === ele.title ? "fa-circle-pause" : "fa-circle-play"} text-[2rem] mr-4 hover:scale-110 transition-transform`}
          ></i>
        </button>

        <div className="w-full flex gap-8 justify-between">
          <div>
            <div className="text-2xl font-bold">{ele.title}</div>
            <div>{ele.artist}</div>
          </div>
          <div className="flex flex-col items-end">
            <div>{ele.album}</div>
            <div>{ele.duration}</div>
          </div>
        </div>
      </div>
    );
  });

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-2xl">
        {The_Items}
        <audio ref={audioRef} controls className="hidden" />
      </div>
    </div>
  );
};

export default App;
