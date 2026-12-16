import { useEffect } from 'react';

export default function SEOHead({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | MMS CAR TRAVELS`
      : 'MMS CAR TRAVELS | Your Journey. Your Choice.';
    document.title = fullTitle;

    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', description);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);
  }, [title, description]);

  return null;
}
