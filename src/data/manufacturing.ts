import { media } from './site';

const file = (name: string) => media(`manufacturing/${name}`);

export type Shot = {
  id: string;
  src: string; // photo, or the still shown before a clip plays
  video?: string;
  width: number;
  height: number;
  alt: string;
};

const photo = (id: string, width: number, height: number, alt: string): Shot => ({ id, src: file(`${id}.webp`), width, height, alt });
const clip = (id: string, width: number, height: number, alt: string): Shot => ({ ...photo(id, width, height, alt), video: file(`${id}.mp4`) });

export const shots = {
  weld: clip('weld', 864, 1080, 'Kintoh in green laser safety glasses, laser welding an aluminum sheet on a transformer coil'),
  seam: clip('seam', 1280, 720, 'Close view of the laser welding gun throwing sparks along the edge of the aluminum sheet'),
  line: clip('line', 864, 1080, 'The foil winding line, with a roll of copper foil on its decoiler'),
  section: photo('coil-section', 1500, 1125, 'Open end of a finished coil, showing its layers and aluminum terminals'),
  coil: photo('coil-full', 1050, 1400, 'Finished coil with aluminum terminals standing on the factory floor'),
  insulation: photo('insulation', 1050, 1400, 'Diamond-dotted insulation paper banded around the outside of a coil'),
  end: photo('coil-end', 1400, 1050, 'End view of a coil, with every insulated layer visible'),
  copper: photo('copper-coils', 1461, 1500, 'A long row of finished coils with copper terminals'),
  rows: photo('coil-rows', 1050, 1400, 'Two rows of finished coils on trolleys'),
  stock: photo('stock', 1500, 907, 'Finished coils stacked on wooden pallets'),
  core: photo('on-core', 1700, 1360, 'Coils mounted on transformer cores along the assembly floor'),
};

export const manufacturing = {
  title: 'Building the coils inside power transformers',
  intro:
    'Not all of my engineering happens on a screen. I also work on the factory floor, winding, welding and insulating the heavy foil coils that carry current in power transformers.',
  facts: [
    { value: '3750 / 4200 kVA', label: 'transformer rating of the secondary coils I wind' },
    { value: '3 sheets', label: 'of aluminum foil wound together in each secondary' },
  ],
  processTitle: 'From bare foil to finished coil',
  steps: [
    {
      title: 'Setting up the winding line',
      text: 'Foil and interlayer insulation feed in from the decoilers. The former is prepared and wrapped in insulation paper before the first turn.',
      shot: shots.line,
    },
    {
      title: 'Winding layer by layer',
      text: 'Metal and insulation build up together, turn by turn. I dress each layer by hand to keep it flat and tight, and check that the edges stay aligned.',
      shot: shots.section,
    },
    {
      title: 'Laser welding the joints',
      text: 'Sheets and terminals are joined with a handheld laser welder, in one clean, continuous seam along the joint.',
      shot: shots.seam,
    },
    {
      title: 'Insulating and finishing',
      text: 'Diamond-dotted paper wraps the outer layers, and banding tape locks it in place.',
      shot: shots.insulation,
    },
  ],
  results: [
    { text: 'Coils mounted on their transformer cores', shot: shots.core },
    { text: 'Finished coils with copper terminals', shot: shots.copper },
  ],
  gallery: [shots.weld, shots.seam, shots.line, shots.coil, shots.end, shots.insulation, shots.copper, shots.rows, shots.stock, shots.core],
};
