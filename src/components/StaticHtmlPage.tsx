import { useEffect } from 'react';

import { initializeFuzzyPage } from '../utils/initializeFuzzyPage';

type StaticHtmlPageProps = {
  title: string;
  bodyClass?: string;
  html: string;
};

export default function StaticHtmlPage({ title, bodyClass = '', html }: StaticHtmlPageProps) {
  useEffect(() => {
    document.title = title;
    document.body.className = bodyClass;

    return initializeFuzzyPage();
  }, [title, bodyClass, html]);

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
