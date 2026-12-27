import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export interface HeadingSegment {
  text: string;
  italic?: boolean;
}

interface BlurRevealHeadingProps {
  segments: HeadingSegment[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  trigger?: 'mount' | 'view';
  baseDelay?: number;
  stagger?: number;
}

/**
 * Word-level blur-to-sharp entrance animation matching the site's editorial motion language.
 */
export const BlurRevealHeading: React.FC<BlurRevealHeadingProps> = ({
  segments,
  as = 'h2',
  className = '',
  trigger = 'view',
  baseDelay = 0,
  stagger = 0.05,
}) => {
  const tokens: { word: string; italic?: boolean }[] = [];
  segments.forEach((seg) => {
    const words = seg.text.trim().split(/\s+/);
    words.forEach((w) => {
      if (w) tokens.push({ word: w, italic: seg.italic });
    });
  });

  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial="hidden"
      {...(trigger === 'mount'
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 'some' } })}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: baseDelay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {tokens.map((tok, i) => (
        <motion.span
          key={`${tok.word}-${i}`}
          className={`inline-block mr-[0.26em] last:mr-0 ${
            tok.italic ? 'font-serif-italic font-normal tracking-[-0.01em]' : ''
          }`}
          variants={{
            hidden: { opacity: 0, filter: 'blur(10px)', y: 6 },
            visible: {
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
              transition: { duration: 0.4, ease: EASE_OUT },
            },
          }}
        >
          {tok.word}
        </motion.span>
      ))}
    </Tag>
  );
};

interface RevealItemProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  trigger?: 'mount' | 'view';
  y?: number;
  blur?: number;
}

export const RevealItem: React.FC<RevealItemProps> = ({
  children,
  className = '',
  delay = 0,
  trigger = 'view',
  y = 12,
  blur = 6,
}) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      {...(trigger === 'mount'
        ? {
            animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
            transition: { duration: 0.4, delay, ease: EASE_OUT },
          }
        : {
            whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
            viewport: { once: true, amount: 'some' },
            transition: { duration: 0.4, delay, ease: EASE_OUT },
          })}
    >
      {children}
    </motion.div>
  );
};

interface HoverLiftCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const HoverLiftCard: React.FC<HoverLiftCardProps> = ({
  children,
  className = '',
  onClick,
}) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.22, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ActionPillProps {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  variant?: 'primary' | 'dark' | 'light' | 'outlineDark';
  size?: 'sm' | 'md';
  className?: string;
  type?: 'button' | 'submit';
}

/**
 * Pill CTA button using the PRIMEedu palette (#E4572E primary, #141B34 ink, #1B7295 highlights).
 */
export const ActionPill: React.FC<ActionPillProps> = ({
  label,
  onClick,
  href,
  target,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
}) => {
  const pillStyles = {
    primary: 'bg-[#E4572E] text-white hover:bg-[#C94620]',
    dark: 'bg-[#141B34] text-white hover:bg-[#1E284D]',
    light: 'bg-white text-[#141B34] border border-[#141B34]/15 hover:bg-[#F4F6FA]',
    outlineDark:
      'bg-white/10 text-white border border-white/25 hover:bg-white/20 backdrop-blur-sm',
  }[variant];

  const badgeStyles = {
    primary: 'bg-white text-[#141B34]',
    dark: 'bg-[#E4572E] text-white',
    light: 'bg-[#141B34] text-white',
    outlineDark: 'bg-[#E4572E] text-white',
  }[variant];

  const padding =
    size === 'sm'
      ? 'pl-4 pr-1.5 py-1.5 text-[13.5px] gap-2.5'
      : 'pl-5 pr-1.5 py-2 text-[14.5px] gap-3';
  const badgeSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';

  const content = (
    <>
      <span className="font-semibold tracking-[-0.01em] whitespace-nowrap">{label}</span>
      <span
        className={`${badgeSize} ${badgeStyles} rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]`}
      >
        <ArrowRight className="w-3.5 h-3.5 -rotate-45 group-hover:rotate-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
      </span>
    </>
  );

  const sharedClass = `group inline-flex items-center rounded-full cursor-pointer transition-colors duration-200 ${pillStyles} ${padding} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={sharedClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={sharedClass}>
      {content}
    </button>
  );
};
