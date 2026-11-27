import { Globe, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import type { SocialKey } from "@/data/types";

/** Icon for a social link key. */
export function SocialIcon({ name, className = "size-[18px]" }: { name: SocialKey; className?: string }) {
  switch (name) {
    case "github":
      return <FaGithub className={className} aria-hidden="true" />;
    case "linkedin":
      return <FaLinkedinIn className={className} aria-hidden="true" />;
    case "email":
      return <Mail className={className} aria-hidden="true" />;
    case "phone":
      return <Phone className={className} aria-hidden="true" />;
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}
