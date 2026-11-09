'use client';

import { ReactNode } from 'react';
import clsx from 'clsx';
import Link from 'next/link';

import { useLocalized } from '@application/locale/LocaleProvider';

import { TLiveDemo } from '@domain/works/liveDemos';

import Tag from '@ui/atoms/tag/Tag';
import Content from '@ui/atoms/typography/Content';
import Heading from '@ui/atoms/typography/Heading';
import Label from '@ui/atoms/typography/Label';
import ArrowRightIcon from '@ui/icons/arrow-right.svg';
import ArrowUpRightIcon from '@ui/icons/arrow-up-right.svg';

import classes from './DemoCard.module.scss';

export type TDemoCardLayout = 'feature' | 'feature_reverse' | 'inline';

type TProps = {
  demo: TLiveDemo;
  layout: TDemoCardLayout;
  preview: ReactNode;
  className?: string;
};

const MESSAGES = {
  ru: { openLive: 'Открыть живую версию', openSite: 'Открыть сайт', newTab: '(откроется в новой вкладке)' },
  en: { openLive: 'Open the live version', openSite: 'Open the site', newTab: '(opens in a new tab)' },
} as const;

export default function DemoCard(props: TProps) {
  const { demo, layout, preview, className } = props;
  const t = useLocalized(MESSAGES);
  const { href, external, award } = demo;
  const newTab = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <article className={clsx(classes.card, classes[`card_layout_${layout}`], className)}>
      {href ? (
        <Link href={href} className={classes.card__stage} tabIndex={-1} aria-hidden {...newTab}>
          {preview}
        </Link>
      ) : (
        <div className={classes.card__stage}>{preview}</div>
      )}

      <div className={classes.card__body}>
        <Heading variant='h3'>{demo.name}</Heading>
        {award && (
          <a className={classes.card__award} href={award.href} title={award.category} target='_blank' rel='noopener noreferrer'>
            <span className={classes.card__award_dot} aria-hidden />
            <Label className={classes.card__award_label}>{award.label}</Label>
            <ArrowUpRightIcon className={classes.card__award_icon} aria-hidden />
            <span className={classes.card__sr}>
              {award.category} {t.newTab}
            </span>
          </a>
        )}
        <Content as='p' size='mini' className={classes.card__proves}>
          {demo.proves}
        </Content>
        <div className={classes.card__tags}>
          {demo.tech.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
        {href && (
          <Link href={href} className={classes.card__open} {...newTab}>
            <Label>{external ? t.openSite : t.openLive}</Label>
            {external ? (
              <ArrowUpRightIcon className={classes.card__open_icon} aria-hidden />
            ) : (
              <ArrowRightIcon className={classes.card__open_icon} aria-hidden />
            )}
            {external && <span className={classes.card__sr}>{t.newTab}</span>}
          </Link>
        )}
      </div>
    </article>
  );
}
