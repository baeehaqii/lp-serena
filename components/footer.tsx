import Image from "next/image";
// lucide-react v1 dropped brand icons (Instagram/Facebook/Youtube), so we
// map socials to the closest generic glyphs that still ship.
import { Camera, Users, PlayCircle, MapPin } from "lucide-react";
import { footer } from "@/data/content";

const socialIcons: Record<string, React.ElementType> = {
  Instagram: Camera,
  Facebook: Users,
  YouTube: PlayCircle,
};

export default function Footer() {
  return (
    <footer className="bg-brand-surface border-t border-brand-outline/60 py-14">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Image
            src="/logo&fav/sgm-cropped.png"
            alt="Sapphire Griya Modern"
            width={460}
            height={280}
            className="h-14 w-auto mb-3"
            style={{ width: "auto" }}
          />
          <div className="flex items-start gap-2 text-brand-on-muted text-sm mb-5 max-w-sm leading-relaxed">
            <MapPin size={15} className="text-brand-secondary shrink-0 mt-0.5" />
            {footer.address}
          </div>
          <p className="text-xs text-brand-muted">{footer.copyright}</p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-brand-primary mb-1">Legal</h4>
          {["Privacy Policy", "Terms of Service"].map((l) => (
            <a
              key={l}
              href="#"
              className="text-brand-on-muted hover:text-brand-primary transition-colors text-sm cursor-pointer"
            >
              {l}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-brand-primary mb-1">Connect</h4>
          {footer.socials.map((s) => {
            const Icon = socialIcons[s] ?? Camera;
            return (
              <a
                key={s}
                href="#"
                className="flex items-center gap-2 text-brand-on-muted hover:text-brand-primary transition-colors text-sm cursor-pointer"
              >
                <Icon size={15} className="text-brand-secondary" />
                {s}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
