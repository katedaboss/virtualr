import { resourcesLinks } from "../constants";
import { platformLinks } from "../constants";
import { communityLinks } from "../constants";
const Footer = () => {
  return (
    <footer className="border-t border-neutral-700 mt-20 py-10">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <p className="mb-4 font-semibold text-md">Resources</p>
          <ul className="space-y-2">
            {resourcesLinks.map((resources, index) => (
              <li key={index}>
                <a
                  className="text-neutral-300 hover:text-white"
                  href={resources.href}
                >
                  {resources.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-semibold text-md">Platform</p>
          <ul className="space-y-2">
            {platformLinks.map((platform, index) => (
              <li key={index}>
                <a
                  className="text-neutral-300 hover:text-white"
                  href={platform.href}
                >
                  {platform.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-semibold text-md">Community</p>
          <ul className="space-y-2">
            {communityLinks.map((community, index) => (
              <li key={index}>
                <a
                  className="text-neutral-300 hover:text-white"
                  href={community.href}
                >
                  {community.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
