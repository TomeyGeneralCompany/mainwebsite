import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import PageHero from '@/components/site/PageHero';

const channels = [
  {
    name: 'Dialogike',
    description:
      'Dialogike is a YouTube channel owned by Tomey General Company that explores cybernetics and its applications in theology, social economics, and related fields. The channel serves as a platform for in-depth discussion and analysis of how cybernetic principles intersect with broader intellectual and practical concerns.',
    url: 'https://www.youtube.com/@Dialogike17',
    action: 'Visit Dialogike on YouTube',
  },
  {
    name: 'Cessair Music Company',
    description:
      'Cessair Music Company is a YouTube channel owned by Tomey General Company that features neoclassical piano music. The channel is dedicated to original and interpretive piano work, offering composition-focused listening for study, reflection, and quiet hours.',
    url: 'https://www.youtube.com/@CessairMusic',
    action: 'Visit Cessair Music on YouTube',
  },
  {
    name: 'Paul Revere Media',
    description:
      'Paul Revere Media is a YouTube channel featured in the Tomey General Company media network. The channel publishes short-form video content, which can be browsed through its Shorts feed.',
    url: 'https://www.youtube.com/@PaulRevereMedia/shorts',
    action: 'Visit Paul Revere Media on YouTube',
  },
];

export default function Media() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <PageHero
          title="Media &amp; Communications"
          description="Video production, channel operations, and digital media activity."
        />

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Channels</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">Where We Publish</h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
            </div>

            <div className="mt-10 grid gap-0 border-l border-t border-line lg:grid-cols-2">
              {channels.map((channel, index) => (
                <div
                  key={channel.name}
                  className="flex flex-col border-r border-b border-line bg-white p-8 shadow-[inset_0_4px_0_#08bfc1]"
                >
                  <p className="text-sm font-black tracking-[0.1em] text-teal-deep">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-4 text-xl font-black uppercase leading-tight">{channel.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-body">{channel.description}</p>
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 self-start border-2 border-brand bg-brand px-5 py-3 text-xs font-black uppercase tracking-[0.12em] text-white shadow-[4px_4px_0_#08bfc1] transition hover:-translate-y-0.5"
                  >
                    {channel.action} →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

