import React, { ReactElement, useState } from 'react';

import { useAppTranslations } from '@/hooks';
import { useData } from '@/hooks/use-data';
import { Buttons, Icons } from '@/shared';

type ItemProps = {
  title: string | ReactElement;
  comment?: string;
  icon: ReactElement;
};

const Item: React.FC<ItemProps> = ({ title, icon, comment }) => (
  <div className="flex w-full pt-1 items-center cv-print:pt-0.5">
    <div className="flex">{icon}</div>
    <div className="flex pl-2 items-baseline flex-col cv-print:text-sm">
      {title}
      {comment && <span className="text-sm ">{comment}</span>}
    </div>
  </div>
);

const EmailInfo = () => {
  const { t } = useAppTranslations();
  const { data } = useData();
  const [emailIsShown, setEmailIsShown] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'copied' | 'failed' | null>(null);

  const email = data?.main_info?.email;
  if (!email) return null;

  const handleClick = async () => {
    if (!emailIsShown) {
      setEmailIsShown(true);
      return;
    }

    setCopyStatus(null);
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  };

  return (
    <Item
      icon={<Icons.Email className="fill-white" />}
      title={
        <>
          <button
            type="button"
            className="inline-flex min-h-6 items-center gap-2 text-left underline-offset-4 hover:cursor-pointer hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cv-print:hidden"
            title={emailIsShown ? t('common:emailCopy') : undefined}
            onClick={handleClick}
          >
            <span className="wrap-anywhere">{emailIsShown ? email : t('common:links.email')}</span>
            {emailIsShown && (
              <>
                <span className="sr-only">{t('common:emailCopy')}</span>
                <svg
                  aria-hidden="true"
                  className="size-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {copyStatus === 'copied' ? (
                    <path d="m5 12 4 4L19 6" />
                  ) : (
                    <>
                      <rect x="8" y="8" width="12" height="12" rx="2" />
                      <path d="M16 4H6a2 2 0 0 0-2 2v10" />
                    </>
                  )}
                </svg>
              </>
            )}
          </button>
          <output className="sr-only cv-print:hidden">
            {copyStatus === 'copied' && t('common:emailCopied')}
            {copyStatus === 'failed' && t('common:emailCopyFailed')}
          </output>
          {copyStatus === 'failed' && (
            <span aria-hidden="true" className="text-sm cv-print:hidden">
              {t('common:emailCopyFailed')}
            </span>
          )}
          <span className="hidden cv-print:inline">{email}</span>
        </>
      }
    />
  );
};

const LocationInfo = () => {
  const { t } = useAppTranslations();
  const { data, parseI18Data } = useData();
  const location = data?.main_info?.location;

  if (!location) return null;

  const locationTitle = parseI18Data(location.title);
  const title = (
    <>
      <Buttons.Link className="cv-print:hidden" href={location.link} title={t('common:links.location') as string}>
        {locationTitle}
      </Buttons.Link>
      <span className="hidden cv-print:inline">{locationTitle}</span>
    </>
  );

  return <Item icon={<Icons.Marker className="fill-white" />} title={title} comment={parseI18Data(location.comment)} />;
};

const FamilyInfo = () => {
  const { data, parseI18Data } = useData();
  const family = data?.main_info?.family;

  if (!family) return null;

  return <Item icon={<Icons.Family className="fill-white" />} title={parseI18Data(family)} />;
};

const Info = () => (
  <div className="flex w-full pt-2 flex-col cv-print:pt-1">
    <EmailInfo />
    <LocationInfo />
    <FamilyInfo />
  </div>
);

export default Info;
