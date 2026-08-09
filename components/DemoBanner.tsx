const WEBBLE_URL = 'https://trywebble.com';

export default function DemoBanner() {
  return (
    <div className="bg-espresso px-4 py-2 text-center text-[13px] text-cream/80">
      <span className="font-medium text-cream">Demo site.</span> Ember &amp; Oak is a fictional cafe
      built to show what a small-business site can do —{' '}
      <a
        href={WEBBLE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-ember-light underline underline-offset-4 hover:text-cream"
      >
        built by Webble
      </a>
      .
    </div>
  );
}
