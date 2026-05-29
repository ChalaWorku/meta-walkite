import React, { useEffect, useState, useRef } from 'react';
import AgoraRTC, { 
  IAgoraRTCClient, 
  ICameraVideoTrack, 
  IMicrophoneAudioTrack,
  IRemoteVideoTrack,
  IRemoteAudioTrack
} from 'agora-rtc-sdk-ng';
import { PhoneOff, Mic, MicOff, Video, VideoOff, Maximize2, Minimize2 } from 'lucide-react';

const AGORA_APP_ID = "YOUR_AGORA_APP_ID"; // Get from agora.io
const AGORA_TOKEN = null; // Set to null for testing or use a token server
const CHANNEL_NAME = "main-channel";

interface VideoCallProps {
  onEndCall: () => void;
  isAudioOnly?: boolean;
}

const VideoCall: React.FC<VideoCallProps> = ({ onEndCall, isAudioOnly = false }) => {
  const [localTracks, setLocalTracks] = useState<[IMicrophoneAudioTrack, ICameraVideoTrack] | null>(null);
  const [remoteUsers, setRemoteUsers] = useState<any[]>([]);
  const [micEnabled, setMicEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(!isAudioOnly);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const clientRef = useRef<IAgoraRTCClient | null>(null);
  const localVideoRef = useRef<HTMLDivElement>(null);
  const remoteVideoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initAgora = async () => {
      clientRef.current = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

      clientRef.current.on("user-published", async (user, mediaType) => {
        await clientRef.current?.subscribe(user, mediaType);
        if (mediaType === "video") {
          setRemoteUsers(prev => [...prev, user]);
          setTimeout(() => {
            user.videoTrack?.play(remoteVideoRef.current!);
          }, 100);
        }
        if (mediaType === "audio") {
          user.audioTrack?.play();
        }
      });

      clientRef.current.on("user-unpublished", (user) => {
        setRemoteUsers(prev => prev.filter(u => u.uid !== user.uid));
      });

      try {
        await clientRef.current.join(AGORA_APP_ID, CHANNEL_NAME, AGORA_TOKEN, null);
        
        const [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks();
        setLocalTracks([audioTrack, videoTrack]);
        
        if (videoTrack) {
          videoTrack.play(localVideoRef.current!);
        }
        
        await clientRef.current.publish([audioTrack, videoTrack]);
      } catch (err) {
        console.error("Agora Init Error:", err);
      }
    };

    initAgora();

    return () => {
      localTracks?.[0]?.close();
      localTracks?.[1]?.close();
      clientRef.current?.leave();
    };
  }, []);

  const toggleMic = () => {
    if (localTracks?.[0]) {
      localTracks[0].setEnabled(!micEnabled);
      setMicEnabled(!micEnabled);
    }
  };

  const toggleVideo = () => {
    if (localTracks?.[1]) {
      localTracks[1].setEnabled(!videoEnabled);
      setVideoEnabled(!videoEnabled);
    }
  };

  return (
    <div className={`fixed inset-0 z-50 bg-black flex flex-col transition-all duration-500 ${isFullscreen ? 'p-0' : 'p-4'}`}>
      {/* Remote Video Container */}
      <div className="flex-1 relative rounded-3xl overflow-hidden bg-gray-900 shadow-2xl">
        <div ref={remoteVideoRef} className="w-full h-full flex items-center justify-center">
          {remoteUsers.length === 0 && (
            <div className="text-white flex flex-col items-center animate-pulse">
              <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mb-4">
                <Video className="w-10 h-10 text-gray-500" />
              </div>
              <p className="text-xl font-medium">Namni biraa seenuun eeggamaa jira...</p>
            </div>
          )}
        </div>

        {/* Local Video Overlay */}
        <div 
          ref={localVideoRef} 
          className="absolute bottom-6 right-6 w-32 h-48 md:w-48 md:h-64 bg-gray-800 rounded-2xl shadow-2xl border-2 border-white/20 overflow-hidden cursor-pointer hover:scale-105 transition-transform"
        />

        {/* Floating Controls */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center space-x-6 px-8 py-4 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 shadow-2xl">
          <button 
            onClick={toggleMic}
            className={`p-4 rounded-full transition ${micEnabled ? 'bg-white/20 text-white hover:bg-white/30' : 'bg-red-500 text-white'}`}
          >
            {micEnabled ? <Mic /> : <MicOff />}
          </button>
          
          <button 
            onClick={onEndCall}
            className="p-5 bg-red-600 hover:bg-red-700 text-white rounded-full transition transform hover:scale-110 shadow-xl"
          >
            <PhoneOff className="w-8 h-8" />
          </button>

          {!isAudioOnly && (
            <button 
              onClick={toggleVideo}
              className={`p-4 rounded-full transition ${videoEnabled ? 'bg-white/20 text-white hover:bg-white/30' : 'bg-red-500 text-white'}`}
            >
              {videoEnabled ? <Video /> : <VideoOff />}
            </button>
          )}

          <button 
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-4 rounded-full bg-white/20 text-white hover:bg-white/30 transition"
          >
            {isFullscreen ? <Minimize2 /> : <Maximize2 />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCall;
