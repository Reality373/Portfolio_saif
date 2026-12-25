import Scene from './Scene';
import WaveEdge from './WaveEdge';
import ChapterArt, { ChapterArtKind } from './art/ChapterArt';

interface ChapterBandProps {
  art: ChapterArtKind;
  chapter: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  headingId?: string;
}

/** Opening scene of a chapter, with its title on a readable plaque. */
export default function ChapterBand({ art, chapter, title, lede, headingId }: ChapterBandProps) {
  return (
    <div className={`chapter-band chapter-${art}`}>
      <Scene>
        <ChapterArt kind={art} />
      </Scene>
      <WaveEdge />
      <div className="studio-shell chapter-band-inner">
        <div className="story-frame chapter-plaque">
          <p className="studio-kicker">{chapter}</p>
          <h2 id={headingId} className="studio-section-title">{title}</h2>
          <p className="chapter-lede">{lede}</p>
        </div>
      </div>
    </div>
  );
}
