import DoodleHeart from './DoodleHeart';

export default function CelebrationHeading({ kicker, title, intro }: {
  kicker: string;
  title: string;
  intro: string;
}) {
  return <header className="celebration-heading hero-enter">
    <span className="celebration-kicker">{kicker}</span>
    <div className="celebration-title-row"><h1>{title}</h1><DoodleHeart /></div>
    <p>{intro}</p>
  </header>;
}
