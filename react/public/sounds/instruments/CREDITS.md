# Instrument samples

Folders here: acoustic_grand_piano, bright_acoustic_piano, electric_grand_piano,
electric_piano_1, string_ensemble_1, string_ensemble_2, violin, synth_strings_1, sitar.
Each folder has all 88 piano notes, A0 to C8, named with flats (`C4.mp3`, `Db4.mp3`, ...).

Source: **FluidR3_GM** soundfont by Frank Wen, rendered to MP3 by
[gleitz/midi-js-soundfonts](https://github.com/gleitz/midi-js-soundfonts).

License: [Creative Commons Attribution 3.0](https://creativecommons.org/licenses/by/3.0/).
You may use and change these files, including in public projects, as long as this credit stays.

The other 119 General MIDI instruments are not copied here. `src/data/instruments.ts`
lists all 128 and builds a URL that loads them on demand from the soundfont's GitHub Pages site.
