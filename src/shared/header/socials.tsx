import React from 'react';

import { useAppTranslations } from '@/hooks';
import { useData } from '@/hooks/use-data';
import { Buttons, Icons } from '@/shared';

const Socials = () => {
  const { t } = useAppTranslations();
  const { data } = useData();
  const recommendations = data?.profile?.recommendations_link;

  const socials = [
    {
      id: 'github',
      title: t('common:social.github'),
      href: data?.main_info?.github,
      Icon: Icons.GitHub,
    },
    {
      id: 'linkedIn',
      title: t('common:social.linkedIn'),
      href: data?.main_info?.linked_in,
      Icon: Icons.LinkedIn,
    },
    {
      id: 'facebook',
      title: t('common:social.facebook'),
      href: data?.main_info?.facebook,
      Icon: Icons.Facebook,
    },
  ];

  return (
    <div
      className={
        'w-full flex flex-wrap items-center justify-center bg-primary-950 md:rounded-bl-xs md:rounded-br-xs gap-1 py-0.5'
      }
    >
      {socials
        .filter(s => s.href)
        .map(({ Icon, href, title, id }) => (
          <a tabIndex={-1} key={id} title={title} rel="noreferrer noopener" target="_blank" href={href as string}>
            <Buttons.Button role="button" aria-label={title} size="icon" variant="icon" className="text-white">
              <Icon className="fill-white" />
            </Buttons.Button>
          </a>
        ))}
      {recommendations && (
        <a
          href={recommendations}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={t('common:recommendations')}
          title={t('common:recommendations')}
          className="inline-flex size-12 items-center justify-center rounded-full text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white cv-print:hidden"
        >
          <svg
            aria-hidden="true"
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinejoin="round"
              d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"
            />
          </svg>
        </a>
      )}
    </div>
  );
};

export default Socials;
