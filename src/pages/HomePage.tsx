import React, { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  FileCheck2,
  GraduationCap,
  Home,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plane,
  PlaneLanding,
  Star,
  Stamp,
  Clock,
} from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/businessConfig';
import {
  ActionPill,
  BlurRevealHeading,
  HoverLiftCard,
  RevealItem,
} from '../components/Motion';
import { useOfficeStatus } from '../utils/officeHours';

interface HomePageProps {
  onSectionClick: (sectionId: string) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'admission-guidance': <GraduationCap className="w-5 h-5" />,
  'visa-assistance': <Stamp className="w-5 h-5" />,
  'travel-support': <Plane className="w-5 h-5" />,
  'accommodation-assistance': <Home className="w-5 h-5" />,
  'career-counselling': <Compass className="w-5 h-5" />,
  'documentation-support': <FileCheck2 className="w-5 h-5" />,
  'post-arrival-support': <PlaneLanding className="w-5 h-5" />,
};

export const HomePage: React.FC<HomePageProps> = ({ onSectionClick }) => {
  const officeStatus = useOfficeStatus();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    courseInterest: BUSINESS_CONFIG.courses[0].name,
    city: 'Ranchi',
  });
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${BUSINESS_CONFIG.name}, I would like to book a counselling session.`,
      '',
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Course interest: ${formData.courseInterest}`,
      `City: ${formData.city.trim()}`,
    ];
    const url = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="top">
      {/* SECTION 2: HERO (Split Layout) */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-8 pt-5 pb-12 sm:pt-12 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <RevealItem trigger="mount" delay={0.05} y={8} blur={4}>
              <div className="inline-flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D9A441] text-[#141B34] text-[12px] font-semibold tracking-wide">
                  Ranchi · Pan India &amp; Abroad
                </span>
                <a
                  href={BUSINESS_CONFIG.googleRating.listingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#141B34]/12 text-[12px] font-semibold text-[#141B34] hover:border-[#1B7295] transition-colors"
                >
                  <Star className="w-3.5 h-3.5 fill-[#D9A441] text-[#D9A441]" />
                  <span>
                    {BUSINESS_CONFIG.googleRating.score} ({BUSINESS_CONFIG.googleRating.reviewCount}{' '}
                    Google reviews)
                  </span>
                </a>
              </div>
            </RevealItem>

            <BlurRevealHeading
              as="h1"
              trigger="mount"
              baseDelay={0.12}
              segments={[
                { text: 'Guiding students from Ranchi & across India into' },
                { text: 'global', italic: true },
                { text: 'opportunities.' },
              ]}
              className="text-[31px] sm:text-[50px] lg:text-[56px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#141B34] mb-4"
            />

            <RevealItem trigger="mount" delay={0.28} y={10} blur={4}>
              <p className="text-[15.5px] sm:text-[18px] font-medium text-[#1B7295] mb-2.5">
                “{BUSINESS_CONFIG.tagline}”
              </p>
              <p className="text-[14.5px] sm:text-[16.5px] leading-[1.6] text-[#475069] max-w-[580px] mb-5 sm:mb-7">
                {BUSINESS_CONFIG.name} advises students from Ranchi and across India for MBBS,
                B.Tech, BDS, Nursing, Pharmacy, MBA, BBA, and Law admissions in India and abroad.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-7">
                <ActionPill
                  label="Book a counselling session"
                  variant="primary"
                  onClick={() => onSectionClick('contact')}
                />
                <ActionPill
                  label="Explore courses"
                  variant="light"
                  onClick={() => onSectionClick('courses')}
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#475069]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#1B7295]" />
                  <strong className="text-[#141B34] font-semibold">
                    {officeStatus.displayHours}
                  </strong>
                  {officeStatus.showBadge && officeStatus.badgeText && (
                    <span className="ml-1 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#D9A441] text-[#141B34]">
                      {officeStatus.badgeText}
                    </span>
                  )}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#1B7295]" />
                  <span>Lalpur, Ranchi</span>
                </span>
              </div>
            </RevealItem>
          </div>

          {/* Right Column: hero.jpg (4:5) */}
          <div className="lg:col-span-5">
            <RevealItem trigger="mount" delay={0.22} y={14} blur={6}>
              <div
                className="relative aspect-[4/5] w-full max-w-[440px] mx-auto rounded-[24px] overflow-hidden border border-[#141B34]/12 shadow-xl flex flex-col justify-between p-6 sm:p-8 text-white bg-[#141B34]"
                role="region"
                aria-label="PRIMEedu Global Consultancy students"
              >
                <img
                  src="/images/hero.jpg"
                  alt="Students representing medical and engineering admissions guidance at PRIMEedu Global Consultancy"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(20,27,52,0.45) 0%, rgba(20,27,52,0.12) 45%, rgba(20,27,52,0.9) 100%)',
                  }}
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D9A441] text-[#141B34] text-[11.5px] font-semibold uppercase tracking-wider">
                    Lalpur · Ranchi
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#141B34]/75 backdrop-blur-sm text-[12px] font-medium text-white">
                    India &amp; Abroad
                  </span>
                </div>

                <div className="relative z-10 mt-auto pt-4 space-y-4">
                  <p className="text-[19px] sm:text-[22px] font-semibold leading-[1.24] tracking-[-0.02em]">
                    MBBS, B.Tech, BDS, Nursing, Pharmacy, MBA, BBA &amp; Law
                  </p>
                  <div className="pt-3 border-t border-white/25 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.12em] text-white/80">
                        Direct Counselling
                      </p>
                      <p className="text-[14.5px] font-semibold">
                        {BUSINESS_CONFIG.phones.primaryDisplay}
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${BUSINESS_CONFIG.name}, I would like to book a counselling session.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#E4572E] hover:bg-[#C94620] text-white text-[12.5px] font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </RevealItem>
          </div>
        </div>
      </section>

      {/* SECTION 3: COURSES GRID (16:9 courses-bg.jpg with dark ink overlay) */}
      <section id="courses" className="max-w-[1240px] mx-auto px-4 sm:px-8 pb-16 sm:pb-20 scroll-mt-20">
        <div className="relative rounded-[24px] overflow-hidden bg-[#141B34] text-white px-5 sm:px-10 py-14 sm:py-18">
          <img
            src="/images/courses-bg.jpg"
            alt="Modern university lecture hall with warm evening light"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Dark ink overlay to ensure WCAG AA contrast */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(20,27,52,0.84) 0%, rgba(20,27,52,0.78) 55%, rgba(20,27,52,0.9) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[1160px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
              <div className="lg:col-span-7">
                <RevealItem>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9A441] text-[#141B34] text-[11px] font-semibold uppercase tracking-[0.12em] mb-3">
                    Courses
                  </span>
                </RevealItem>
                <BlurRevealHeading
                  as="h2"
                  segments={[
                    { text: 'Programmes across India &' },
                    { text: 'abroad.', italic: true },
                  ]}
                  className="text-[32px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.03em] text-white"
                />
              </div>
              <div className="lg:col-span-5">
                <RevealItem delay={0.08}>
                  <p className="text-[14.5px] leading-[1.6] text-white/85">
                    Select any course below to start a WhatsApp inquiry with our Ranchi
                    counselling desk pre-filled with your chosen programme.
                  </p>
                </RevealItem>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {BUSINESS_CONFIG.courses.map((course, idx) => {
                const courseWaUrl = buildWhatsAppUrl(
                  `Hello ${BUSINESS_CONFIG.name}, I would like to ask about ${course.name} admissions.`
                );
                return (
                  <RevealItem key={course.id} delay={idx * 0.04} y={12} className="h-full">
                    <HoverLiftCard className="h-full rounded-[18px] bg-white text-[#141B34] p-6 flex flex-col justify-between shadow-sm">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9A441] text-[#141B34] text-[11px] font-semibold">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[12px] font-semibold text-[#1B7295]">
                            {course.stream}
                          </span>
                        </div>
                        <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#141B34] mb-2">
                          {course.name}
                        </h3>
                        <p className="text-[14px] leading-[1.55] text-[#475069] mb-6">
                          {course.summary}
                        </p>
                      </div>

                      <div>
                        <a
                          href={courseWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between gap-2 w-full sm:w-auto px-4 py-2.5 rounded-full bg-[#E4572E] hover:bg-[#C94620] text-white text-[13.5px] font-semibold transition-colors"
                        >
                          <span>Ask about this course</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" />
                        </a>
                      </div>
                    </HoverLiftCard>
                  </RevealItem>
                );
              })}

              {/* "And more" card */}
              <RevealItem delay={0.32} y={12} className="h-full">
                <HoverLiftCard className="h-full rounded-[18px] bg-[#141B34] border border-white/20 text-white p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9A441] text-[#141B34] text-[11px] font-semibold">
                        09+
                      </span>
                      <span className="text-[12px] font-semibold text-[#D9A441]">
                        More Programmes
                      </span>
                    </div>
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] mb-2">
                      And More Courses
                    </h3>
                    <p className="text-[14px] leading-[1.55] text-white/80 mb-6">
                      Looking for another undergraduate or postgraduate course in India or abroad?
                      Message us directly.
                    </p>
                  </div>

                  <div>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${BUSINESS_CONFIG.name}, I would like to ask about available courses in India and abroad.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-2 w-full sm:w-auto px-4 py-2.5 rounded-full bg-[#E4572E] hover:bg-[#C94620] text-white text-[13.5px] font-semibold transition-colors"
                    >
                      <span>Ask about this course</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>
                  </div>
                </HoverLiftCard>
              </RevealItem>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SERVICES (7 Services Icon Grid) */}
      <section
        id="services"
        className="max-w-[1240px] mx-auto px-4 sm:px-8 py-14 sm:py-20 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-7">
            <RevealItem>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9A441] text-[#141B34] text-[11px] font-semibold uppercase tracking-[0.12em] mb-3">
                Services
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Support at every stage of your' },
                { text: 'journey.', italic: true },
              ]}
              className="text-[32px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#141B34]"
            />
          </div>
          <div className="lg:col-span-5">
            <RevealItem delay={0.08}>
              <p className="text-[15px] leading-[1.6] text-[#475069]">
                Seven focused support services connecting career counselling to post-arrival
                guidance.
              </p>
            </RevealItem>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {BUSINESS_CONFIG.services.map((service, idx) => (
            <RevealItem key={service.id} delay={idx * 0.05} y={12} className="h-full">
              <div className="h-full rounded-[18px] bg-white border border-[#141B34]/10 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="w-10 h-10 rounded-xl bg-[#F4F6FA] border border-[#1B7295]/20 text-[#1B7295] flex items-center justify-center">
                      {SERVICE_ICONS[service.id]}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#D9A441] text-[#141B34] text-[11px] font-semibold">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#141B34] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-[#475069]">
                    {service.description}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </section>

      {/* SECTION 5: ABOUT & HOW WE WORK (4 Steps with 4:5 gradients where process-1..4 would sit) */}
      <section id="about" className="max-w-[1240px] mx-auto px-4 sm:px-8 py-6 scroll-mt-20">
        <div className="rounded-[24px] bg-[#141B34] text-white px-5 sm:px-10 py-14 sm:py-20">
          <div className="max-w-[1160px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/15">
              <div className="lg:col-span-7">
                <RevealItem>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9A441] text-[#141B34] text-[11px] font-semibold uppercase tracking-[0.12em] mb-3">
                    About &amp; How We Work
                  </span>
                </RevealItem>
                <BlurRevealHeading
                  as="h2"
                  segments={[
                    { text: 'Four clear steps from counselling to' },
                    { text: 'arrival.', italic: true },
                  ]}
                  className="text-[32px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.03em] text-white"
                />
              </div>
              <div className="lg:col-span-5">
                <RevealItem delay={0.08}>
                  <p className="text-[14.5px] leading-[1.6] text-white/80">
                    Based in Lalpur, Ranchi, {BUSINESS_CONFIG.name} supports students across India
                    and abroad with a structured, step-by-step admissions workflow.
                  </p>
                </RevealItem>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-10">
              {BUSINESS_CONFIG.processSteps.map((step, idx) => (
                <RevealItem key={step.id} delay={idx * 0.07} y={14}>
                  <div className="h-full flex flex-col">
                    {/* 4:5 process photo (process-1..4.jpg) with dark ink overlay */}
                    <div className="relative aspect-[4/5] rounded-[16px] overflow-hidden border border-white/15 bg-[#141B34] mb-4 p-5 flex flex-col justify-between">
                      <img
                        src={step.image}
                        alt={step.alt}
                        className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(20,27,52,0.45) 0%, rgba(20,27,52,0.12) 45%, rgba(20,27,52,0.88) 100%)',
                        }}
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#D9A441] text-[#141B34] text-[11px] font-semibold">
                          {step.stepLabel}
                        </span>
                      </div>
                      <div className="relative z-10">
                        <p className="text-[20px] font-semibold tracking-[-0.02em] text-white">
                          {step.title}
                        </p>
                      </div>
                    </div>

                    <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-white mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-[14px] leading-[1.55] text-white/80">
                      {step.description}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: REVIEWS (Exact Google reviews + 4.8 / 18 Google reviews badge) */}
      <section
        id="reviews"
        className="max-w-[1240px] mx-auto px-4 sm:px-8 py-16 sm:py-20 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <RevealItem>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9A441] text-[#141B34] text-[11px] font-semibold uppercase tracking-[0.12em] mb-3">
                Reviews
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'What students & families' },
                { text: 'shared.', italic: true },
              ]}
              className="text-[32px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#141B34]"
            />
          </div>

          <RevealItem delay={0.08}>
            <a
              href={BUSINESS_CONFIG.googleRating.listingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-[#141B34]/15 hover:border-[#1B7295] text-[#141B34] transition-colors"
            >
              <Star className="w-4 h-4 fill-[#D9A441] text-[#D9A441] shrink-0" />
              <span className="text-[14px] font-semibold">
                {BUSINESS_CONFIG.googleRating.score} from{' '}
                {BUSINESS_CONFIG.googleRating.reviewCount} Google reviews
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#1B7295] shrink-0" />
            </a>
          </RevealItem>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BUSINESS_CONFIG.reviews.map((review, idx) => (
            <RevealItem
              key={review.id}
              delay={idx * 0.06}
              y={12}
              className={idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <div className="h-full rounded-[18px] bg-white border border-[#141B34]/10 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#D9A441] text-[#141B34] text-[11px] font-semibold">
                      {review.sourceLabel}
                    </span>
                    <div className="flex items-center gap-0.5" aria-label="Google review rating">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#D9A441] text-[#D9A441]"
                        />
                      ))}
                    </div>
                  </div>
                  <blockquote className="text-[15px] leading-[1.65] text-[#141B34] mb-5">
                    “{review.quote}”
                  </blockquote>
                </div>

                <div className="pt-3 border-t border-[#141B34]/10 flex items-center justify-between text-[13px]">
                  <span className="font-semibold text-[#141B34]">
                    {review.author ?? 'Google Reviewer'}
                  </span>
                  <span className="font-medium text-[#1B7295]">{review.sourceLabel}</span>
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </section>

      {/* SECTION 7: BRANCHES STRIP */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-8 pb-16">
        <div className="rounded-[20px] bg-white border border-[#141B34]/10 px-6 py-8 sm:px-8 sm:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#F4F6FA] border border-[#1B7295]/20 text-[#1B7295] flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1B7295]">
                Branches
              </p>
              <h2 className="text-[18px] font-semibold text-[#141B34]">
                Presence across India
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {BUSINESS_CONFIG.branches.map((branch) => (
              <span
                key={branch}
                className="px-4 py-2 rounded-full bg-[#F4F6FA] border border-[#141B34]/12 text-[14px] font-semibold text-[#141B34]"
              >
                {branch}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: OFFICE (Storefront photo placeholder gradient + Ranchi address, hours, phones) */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-8 pb-16 sm:pb-20">
        <div className="rounded-[24px] bg-white border border-[#141B34]/10 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Storefront slot — clean gradient since office-storefront.jpg is missing */}
          <div className="lg:col-span-6">
            <div
              className="relative aspect-[16/10] rounded-[18px] overflow-hidden p-6 sm:p-8 flex flex-col justify-between text-white"
              style={{
                background:
                  'linear-gradient(145deg, #141B34 0%, #1B2C52 55%, #1B7295 100%)',
              }}
              role="region"
              aria-label="PRIMEedu Global Consultancy Ranchi office"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#D9A441] text-[#141B34] text-[11.5px] font-semibold uppercase tracking-wider">
                  Ranchi Head Office
                </span>
              </div>
              <div>
                <p className="text-[22px] sm:text-[26px] font-semibold leading-[1.2] mb-2">
                  {BUSINESS_CONFIG.name}
                </p>
                <p className="text-[14px] text-white/85">
                  Le Desire Complex · Lalpur, Ranchi
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9A441] text-[#141B34] text-[11px] font-semibold uppercase tracking-[0.12em] mb-3">
                Visit Our Office
              </span>
              <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] text-[#141B34]">
                Ranchi Counselling Desk
              </h2>
            </div>

            <div className="space-y-4 text-[14.5px] text-[#141B34]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1B7295] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#141B34]">Address</p>
                  <p className="text-[#475069] leading-[1.6]">
                    {BUSINESS_CONFIG.location.fullAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#1B7295] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#141B34]">Hours</p>
                  <div className="flex flex-wrap items-center gap-2 text-[#475069]">
                    <span>{officeStatus.displayHours}</span>
                    {officeStatus.showBadge && officeStatus.badgeText && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold bg-[#D9A441] text-[#141B34]">
                        {officeStatus.badgeText}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#1B7295] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#141B34]">Phone Numbers</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#475069]">
                    <a
                      href={`tel:${BUSINESS_CONFIG.phones.primaryTel}`}
                      className="font-semibold text-[#1B7295] hover:underline"
                    >
                      {BUSINESS_CONFIG.phones.primaryDisplay} (Primary / WhatsApp)
                    </a>
                    <a
                      href={`tel:${BUSINESS_CONFIG.phones.secondaryTel}`}
                      className="font-medium text-[#141B34] hover:text-[#1B7295]"
                    >
                      {BUSINESS_CONFIG.phones.secondaryDisplay} (Secondary)
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: CONTACT (WhatsApp Consultation Form + Google Maps Embed + Get Directions) */}
      <section
        id="contact"
        className="max-w-[1240px] mx-auto px-4 sm:px-8 pb-12 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Map & Directions */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9A441] text-[#141B34] text-[11px] font-semibold uppercase tracking-[0.12em] mb-3">
                Contact &amp; Location
              </span>
              <BlurRevealHeading
                as="h2"
                segments={[
                  { text: 'Book a counselling' },
                  { text: 'session.', italic: true },
                ]}
                className="text-[32px] sm:text-[42px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#141B34] mb-3"
              />
              <p className="text-[15px] leading-[1.6] text-[#475069]">
                Send your details via WhatsApp or visit our Lalpur, Ranchi office directly.
              </p>
            </div>

            <div className="rounded-[18px] overflow-hidden border border-[#141B34]/12 bg-white h-[260px]">
              <iframe
                title="PRIMEedu Global Consultancy Location Map"
                src={BUSINESS_CONFIG.maps.embedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_CONFIG.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#E4572E] hover:bg-[#C94620] text-white text-[14px] font-semibold transition-colors"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>Get directions</span>
              </a>
              <a
                href={`tel:${BUSINESS_CONFIG.phones.primaryTel}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#141B34]/15 hover:border-[#1B7295] text-[#141B34] text-[14px] font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-[#1B7295] shrink-0" />
                <span>{BUSINESS_CONFIG.phones.primaryDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right: WhatsApp Pre-filled Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[22px] bg-white border border-[#141B34]/10 p-6 sm:p-9 shadow-sm">
              {submittedUrl ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#1B7295]/15 text-[#1B7295] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-[24px] font-semibold text-[#141B34]">
                    Ready to send on WhatsApp
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#475069] max-w-[440px] mx-auto">
                    Your details for{' '}
                    <strong className="text-[#141B34]">{formData.courseInterest}</strong> are
                    prepared for WhatsApp ({BUSINESS_CONFIG.phones.primaryDisplay}). If it did not
                    open automatically, use the button below.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <ActionPill
                      label="Open WhatsApp"
                      variant="primary"
                      href={submittedUrl}
                      target="_blank"
                    />
                    <ActionPill
                      label="Edit details"
                      variant="light"
                      onClick={() => setSubmittedUrl(null)}
                    />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#141B34] mb-1">
                      Request a Counselling Session
                    </h3>
                    <p className="text-[14px] text-[#475069]">
                      Fill in your details to send a pre-filled message directly to our WhatsApp.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-semibold text-[#141B34] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-[12px] bg-[#F4F6FA] border border-[#141B34]/15 px-4 py-3 text-[14.5px] text-[#141B34] placeholder:text-[#475069]/70 focus:outline-none focus:border-[#1B7295]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[13px] font-semibold text-[#141B34] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-[12px] bg-[#F4F6FA] border border-[#141B34]/15 px-4 py-3 text-[14.5px] text-[#141B34] placeholder:text-[#475069]/70 focus:outline-none focus:border-[#1B7295]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-course"
                        className="block text-[13px] font-semibold text-[#141B34] mb-1.5"
                      >
                        Course Interest
                      </label>
                      <select
                        id="contact-course"
                        value={formData.courseInterest}
                        onChange={(e) =>
                          setFormData({ ...formData, courseInterest: e.target.value })
                        }
                        className="w-full rounded-[12px] bg-[#F4F6FA] border border-[#141B34]/15 px-4 py-3 text-[14.5px] text-[#141B34] focus:outline-none focus:border-[#1B7295]"
                      >
                        {BUSINESS_CONFIG.courses.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                        <option value="Other Course">Other Course</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-city"
                        className="block text-[13px] font-semibold text-[#141B34] mb-1.5"
                      >
                        City
                      </label>
                      <input
                        id="contact-city"
                        required
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Ranchi"
                        className="w-full rounded-[12px] bg-[#F4F6FA] border border-[#141B34]/15 px-4 py-3 text-[14.5px] text-[#141B34] placeholder:text-[#475069]/70 focus:outline-none focus:border-[#1B7295]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[13px] text-[#475069]">
                      WhatsApp: {BUSINESS_CONFIG.phones.primaryDisplay} · {officeStatus.displayHours}
                    </p>
                    <ActionPill
                      label="Send on WhatsApp"
                      variant="primary"
                      type="submit"
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
