import type { Cue, Music } from './cues';

type Sound = Cue | Music;

const SOUNDS: Sound[] = [
  'lobby',
  'countdown',
  'join',
  'answer',
  'run',
  'fall',
  'right',
  'ranking',
  'podium',
];

const LOW = 0.25;
const FADE_SECONDS = 0.15;

const load = async (context: AudioContext, sound: Sound) => {
  const response = await fetch(`/sounds/${sound}.mp3`);

  return context.decodeAudioData(await response.arrayBuffer());
};

const start = (buffer: AudioBuffer | undefined, output: AudioNode, loop: boolean) => {
  if (buffer === undefined) {
    return null;
  }

  const source = new AudioBufferSourceNode(output.context, { buffer, loop });

  source.connect(output);

  source.start();

  return source;
};

/** Everything the TV plays. It stays silent, without an error, until the browser allows sound. */
export function openPlayer(onChange: (isBlocked: boolean) => void) {
  const context = new AudioContext();
  const volume = new GainNode(context);
  const musicVolume = new GainNode(context);
  const buffers = new Map<Sound, AudioBuffer>();
  let music: Music | null = null;
  let playing: AudioBufferSourceNode | null = null;

  volume.connect(context.destination);

  musicVolume.connect(volume);

  const isBlocked = () => context.state !== 'running';

  const prepare = async (sound: Sound) => {
    const buffer = await load(context, sound);

    buffers.set(sound, buffer);

    if (sound === music) {
      playing = start(buffer, musicVolume, true);
    }
  };

  context.addEventListener('statechange', () => {
    onChange(isBlocked());
  });

  onChange(isBlocked());

  void Promise.allSettled(SOUNDS.map(async sound => prepare(sound)));

  return {
    unblock: () => {
      void context.resume();
    },
    setVolume: (level: number) => {
      volume.gain.setTargetAtTime(level, context.currentTime, FADE_SECONDS);
    },
    setMusic: (next: Music | null, isLow: boolean) => {
      musicVolume.gain.setTargetAtTime(isLow ? LOW : 1, context.currentTime, FADE_SECONDS);

      if (next === music) {
        return;
      }

      playing?.stop();

      music = next;

      playing = next === null ? null : start(buffers.get(next), musicVolume, true);
    },
    play: (cue: Cue) => {
      // WARNING: a blocked browser keeps what starts now, and would play it all at once later
      if (!isBlocked()) {
        start(buffers.get(cue), volume, false);
      }
    },
    close: () => {
      void context.close();
    },
  };
}
