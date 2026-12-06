import { site } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { OpenStatus } from "@/components/site/OpenStatus";

export function Visit() {
  return (
    <section id="contact" className="container-x scroll-mt-28" aria-labelledby="visit-title">
      <div className="grid overflow-hidden rounded-[2.2rem] border border-line/80 bg-card lg:grid-cols-[1fr_1.15fr]">
        <div className="p-8 sm:p-12">
          <p className="eyebrow">Boutique & atelier</p>
          <h2 id="visit-title" className="mt-5 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.05] tracking-[-0.035em]">
            Passez nous voir à {site.city}.
          </h2>
          <OpenStatus className="mt-5" />
          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="flex items-center gap-2 text-sm text-muted">
                <Icon name="location" size={17} className="text-brand" /> Adresse
              </dt>
              <dd className="mt-2">
                {site.street}
                <br />
                {site.city}, {site.country}
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm text-brand hover:underline">
                  Voir sur Google Maps
                </a>
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-sm text-muted">
                <Icon name="call" size={17} className="text-brand" /> Téléphone
              </dt>
              <dd className="mt-2">
                <a href={`tel:${site.phoneHref}`} className="hover:text-brand">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="flex items-center gap-2 text-sm text-muted">
                <Icon name="clock" size={17} className="text-brand" /> Horaires
              </dt>
              <dd className="mt-2 grid max-w-sm gap-1.5">
                {site.hours.map((h) => (
                  <span key={h.days} className="flex justify-between border-b border-dashed border-line pb-1.5">
                    <span className="text-muted">{h.days}</span>
                    <span>{h.time}</span>
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={site.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ink"
            >
              <Icon name="location" size={18} /> Itinéraire
            </a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <Icon name="whatsapp" size={18} /> WhatsApp
            </a>
          </div>
        </div>
        <div className="relative min-h-[22rem] bg-paper-2">
          <iframe
            title={`Plan d'accès ${site.name}`}
            src={site.mapEmbed}
            className="absolute inset-0 h-full w-full grayscale-[0.85] contrast-[0.95] dark:hue-rotate-180 dark:invert-[0.9]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
