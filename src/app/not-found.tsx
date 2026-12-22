"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/language";

const NotFoundPage = () => {
  const { t } = useLanguage();
  return (
    <main className="lost">
      <h1>{t.notFound.title}</h1>
      <Link className="l" href="/">
        {t.notFound.back}
      </Link>
    </main>
  );
};

export default NotFoundPage;
