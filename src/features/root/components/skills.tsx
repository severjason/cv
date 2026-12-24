import React from 'react';

import { useAppTranslations } from '@/hooks';
import { useData } from '@/hooks/use-data';
import { Icons, Paper, Titles } from '@/shared';

import Item from './skills-item';

const Skills = () => {
  const { t } = useAppTranslations();
  const { data } = useData();

  const skills = data?.skills;
  if (!skills) return null;

  return (
    <>
      <Titles.Section icon={<Icons.Keyboard />} text={`${t('common:skills.title')}`} />
      <Paper className="flex-1">
        {Array.isArray(skills)
          ? skills.map(({ category, items }) => <Item key={category} title={category} skillsList={[items]} />)
          : Object.entries(skills).map(([category, rows]) => (
              <Item key={category} title={category} skillsList={rows} />
            ))}
      </Paper>
    </>
  );
};

export default Skills;
