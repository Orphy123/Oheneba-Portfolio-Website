import { lazy, useState } from "react";

import Optional3D from "./Optional3D";
import { transcripts } from "./content";

const Spectrogram = lazy(() => import("./Spectrogram"));

/** Opt-in demo page, opened from the research section at #audio-lab. */
const AudioLab = () => {
  const [strength, setStrength] = useState(0);
  const heard = transcripts[Math.min(transcripts.length - 1, Math.floor(strength / 22))];
  const fooled = heard !== transcripts[0];

  return (
    <main className='lab'>
      <div className='wrap lab-head'>
        <a className='text-link' href='#research'>
          Back to portfolio
        </a>
        <h1>Make a voice assistant mishear you</h1>
        <p className='lead'>
          The blue bars are speech. Drag the slider to mix in the kind of noise I used in my
          research, and watch what the assistant thinks it heard.
        </p>
      </div>

      <Optional3D fallback={<div className='spectrogram' />}>
        <Spectrogram attack={strength / 100} />
      </Optional3D>

      <div className='wrap demo'>
        <label className='attack'>
          <span>Attack strength</span>
          <input
            type='range'
            min='0'
            max='100'
            value={strength}
            onChange={(event) => setStrength(Number(event.target.value))}
          />
        </label>
        <p className='said'>
          <span>You said</span>
          {transcripts[0]}
        </p>
        <p className={fooled ? "heard fooled" : "heard"} aria-live='polite'>
          <span>The assistant heard</span>
          {heard}
        </p>
        <p className='demo-note'>This is an illustration, not a live model.</p>
      </div>
    </main>
  );
};

export default AudioLab;
