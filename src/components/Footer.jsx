import { gymConfig } from '../data/gymConfig';

const Footer = () => {
  return (
    <footer className="border-t border-zinc-900 bg-zinc-950 p-8 md:p-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-lime-400">{gymConfig.basicInfo.name}</h3>
            <p className="mt-4 text-sm leading-7 text-zinc-400">
              {gymConfig.basicInfo.operatingHours}
            </p>
            <a
              href={`mailto:${gymConfig.basicInfo.supportEmail}`}
              className="mt-2 inline-block text-sm text-zinc-300 transition hover:text-lime-400"
            >
              {gymConfig.basicInfo.supportEmail}
            </a>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {gymConfig.navigationLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-zinc-400 transition hover:text-lime-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Visit Us</h3>
            <p className="mt-4 text-sm leading-7 text-zinc-400">{gymConfig.basicInfo.address}</p>
            <iframe
              src={gymConfig.basicInfo.googleMapsEmbedUrl}
              title="Gym location"
              className="mt-4 h-32 w-full rounded-lg border border-zinc-800"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-900 pt-6 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} {gymConfig.basicInfo.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
