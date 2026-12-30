import { CUES, MUSICS, REACTION_CUES, type Cue, type Music } from './sounds';

type Sound = Cue | Music;

const LOW = 0.25;
const REACTION_VOLUME = 0.4;
const MAX_REACTIONS = 3;
const FADE_SECONDS = 0.15;

const REACTIONS: ReadonlySet<Cue> = new Set(REACTION_CUES);

const load = async (context: AudioContext, sound: Sound) => {
  try {
    const response = await fetch(`/sounds/${sound}.mp3`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await context.decodeAudioData(await response.arrayBuffer());
  } catch (error) {
    console.warn(`Sound ${sound} did not load: ${String(error)}`);
  }
};

const start = (
  buffer: AudioBuffer | undefined,
  output: AudioNode,
  { loop = false, delay = 0 } = {},
) => {
  if (buffer === undefined) {
    return null;
  }

  const source = new AudioBufferSourceNode(output.context, { buffer, loop });

  source.connect(output);

  source.start(output.context.currentTime + delay);

  return source;
};

const openEffects = (output: AudioNode) => {
  const low = new GainNode(output.context, { gain: REACTION_VOLUME });
  const playing = new Set<Cue>();

  low.connect(output);

  return (cue: Cue, buffer: AudioBuffer | undefined, delay: number) => {
    if (!REACTIONS.has(cue)) {
      start(buffer, output, { delay });

      return;
    }

    if (playing.has(cue) || playing.size >= MAX_REACTIONS) {
      return;
    }

    const source = start(buffer, low);

    if (source !== null) {
      playing.add(cue);

      source.addEventListener('ended', () => {
        playing.delete(cue);
      });
    }
  };
};

/** Everything a screen plays. It stays silent, without an error, until the browser allows sound. */
export function openPlayer(onChange: (isBlocked: boolean) => void) {
  const context = new AudioContext();
  const volume = new GainNode(context, { gain: 0 });
  const musicVolume = new GainNode(context);
  const buffers = new Map<Sound, AudioBuffer | undefined>();
  let music: Music | null = null;
  let playing: AudioBufferSourceNode | null = null;

  volume.connect(context.destination);

  musicVolume.connect(volume);

  const playEffect = openEffects(volume);

  const isBlocked = () => context.state !== 'running';

  const prepare = async (sound: Sound) => {
    const buffer = await load(context, sound);

    buffers.set(sound, buffer);

    if (sound === music) {
      playing = start(buffer, musicVolume, { loop: true });
    }
  };

  context.addEventListener('statechange', () => {
    onChange(isBlocked());
  });

  onChange(isBlocked());

  void Promise.allSettled([...MUSICS, ...CUES].map(async sound => prepare(sound)));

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

      playing = next === null ? null : start(buffers.get(next), musicVolume, { loop: true });
    },
    play: (cue: Cue, delay = 0) => {
      // WARNING: a blocked browser keeps what starts now, and would play it all at once later
      if (!isBlocked()) {
        playEffect(cue, buffers.get(cue), delay);
      }
    },
    close: () => {
      void context.close();
    },
  };
}
