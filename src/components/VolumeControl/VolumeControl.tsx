import { useState } from 'react';

type VolumeControlProps = {
  label: string;
};

export function VolumeControl({ label }: VolumeControlProps) {
  const [volume, setVolume] = useState(50);
  const [isMuted, setIsMuted] = useState(false);

  const decreaseVolume = () => setVolume(volume - 10);

  const increaseVolume = () => setVolume(volume + 10);

  const toggleMute = () => setIsMuted(!isMuted);
  const isMinVolume = volume === 0;
  const isMaxVolume = volume === 100;

  return (
    <div>
      <h3>{label}</h3>
      <p>{isMuted ? 'Muted' : `Volume: ${volume}`}</p>
      <button type="button" onClick={decreaseVolume} disabled={isMinVolume}>
        -
      </button>
      <button type="button" onClick={increaseVolume} disabled={isMaxVolume}>
        +
      </button>
      <button type="button" onClick={toggleMute}>
        {isMuted ? 'Unmute' : 'Mute'}
      </button>
    </div>
  );
}
