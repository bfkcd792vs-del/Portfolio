import { useState } from "react";
import { useLanguage } from "@/contexts/language";
import QuickLinks from "./quick-links";

const Contact = ({ email }: { email: string }) => {
  const { t } = useLanguage();
  const [state, setState] = useState<"copy" | "copied" | "failed">("copy");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("copy"), 2200);
  };

  return (
    <footer id="contact">
      <a className="mail m" href={`mailto:${email}`}>
        {email}
      </a>
      <QuickLinks className="links" email={false}>
        <button className="l" onClick={copy}>
          {t.contact[state]}
        </button>
      </QuickLinks>
      <small>Victor Feneis, {new Date().getFullYear()}</small>
    </footer>
  );
};

export default Contact;
