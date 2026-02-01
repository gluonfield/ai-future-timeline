'use client';

import { useState, useEffect, useRef } from 'react';

interface TimelineEvent {
  year: string;
  quarter?: string;
  title: string;
  description: string;
  impact: string;
  era: 'present' | 'near' | 'mid' | 'far' | 'end';
  humanWorkPercent: number;
  icon: string;
  details?: string[];
}

const timelineData: TimelineEvent[] = [
  {
    year: "2025",
    quarter: "Now",
    title: "The Age of Copilots",
    description: "AI assistants augment knowledge workers. Coding copilots, writing assistants, and research tools boost productivity by 30-50%.",
    impact: "Augmentation begins",
    era: "present",
    humanWorkPercent: 95,
    icon: "🤖",
    details: [
      "ChatGPT, Claude, and Gemini handle complex reasoning",
      "GitHub Copilot writes 40% of new code",
      "AI handles routine customer service",
      "Creative tools generate images, music, video"
    ]
  },
  {
    year: "2025",
    quarter: "Q4",
    title: "Agentic Systems Emerge",
    description: "AI agents can complete multi-step tasks autonomously. They browse the web, write code, and execute complex workflows.",
    impact: "Autonomous task completion",
    era: "present",
    humanWorkPercent: 90,
    icon: "⚡",
    details: [
      "Agents book travel, manage calendars",
      "Automated code review and deployment",
      "Research agents synthesize information",
      "First wave of AI-native startups"
    ]
  },
  {
    year: "2026",
    quarter: "Q2",
    title: "The Agent Economy",
    description: "AI agents handle entire job functions. Junior-level knowledge work begins significant automation. Companies restructure.",
    impact: "Job function automation",
    era: "near",
    humanWorkPercent: 80,
    icon: "🌐",
    details: [
      "Entry-level programming largely automated",
      "AI handles 80% of data analysis",
      "Automated accounting and bookkeeping",
      "AI customer success managers"
    ]
  },
  {
    year: "2026",
    quarter: "Q4",
    title: "Expert-Level AI",
    description: "AI systems match senior human experts in specific domains. Medical diagnosis, legal research, and engineering design accelerate.",
    impact: "Expert parity achieved",
    era: "near",
    humanWorkPercent: 70,
    icon: "🎯",
    details: [
      "AI passes specialized professional exams",
      "Automated scientific paper generation",
      "Real-time translation indistinguishable from human",
      "AI-designed products enter market"
    ]
  },
  {
    year: "2027",
    quarter: "Q1",
    title: "AGI Threshold",
    description: "Artificial General Intelligence emerges. Systems can learn any intellectual task a human can, often faster and better.",
    impact: "General intelligence unlocked",
    era: "mid",
    humanWorkPercent: 55,
    icon: "🧠",
    details: [
      "AI researchers accelerate their own development",
      "Scientific breakthroughs every week",
      "Most knowledge work can be automated",
      "Massive economic disruption begins"
    ]
  },
  {
    year: "2027",
    quarter: "Q4",
    title: "The Acceleration",
    description: "AI-driven AI research creates rapid capability gains. What took decades now happens in months. Robotics advances rapidly.",
    impact: "Recursive self-improvement",
    era: "mid",
    humanWorkPercent: 40,
    icon: "🚀",
    details: [
      "AI designs next-generation AI",
      "Humanoid robots enter production",
      "Energy and materials science breakthroughs",
      "First fully automated factories"
    ]
  },
  {
    year: "2028",
    title: "Robots Rise",
    description: "Humanoid robots become economically viable. Physical labor begins large-scale automation. Manufacturing transforms.",
    impact: "Physical work automation",
    era: "mid",
    humanWorkPercent: 30,
    icon: "🦾",
    details: [
      "Tesla Optimus and competitors deploy at scale",
      "Warehouse and logistics fully automated",
      "Construction robots on every site",
      "Automated farming and food production"
    ]
  },
  {
    year: "2029",
    title: "The Great Transition",
    description: "More work done by AI/robots than humans for the first time. Universal Basic Income debates intensify globally.",
    impact: "Automation majority reached",
    era: "far",
    humanWorkPercent: 20,
    icon: "⚖️",
    details: [
      "50%+ of GDP from automated systems",
      "Massive workforce displacement",
      "New economic models emerge",
      "Meaning of 'work' redefined"
    ]
  },
  {
    year: "2030-2032",
    title: "Post-Scarcity Dawn",
    description: "Abundance in energy, food, and goods. Work becomes optional for survival. Humans focus on creativity, relationships, purpose.",
    impact: "Economic liberation",
    era: "far",
    humanWorkPercent: 10,
    icon: "🌅",
    details: [
      "Fusion energy commercialized",
      "Food production costs approach zero",
      "Healthcare AI prevents most diseases",
      "Education fully personalized by AI"
    ]
  },
  {
    year: "2035-2040",
    title: "The New Era",
    description: "Human labor is a choice, not necessity. AI and robots handle production. Humanity explores meaning beyond economic productivity.",
    impact: "Work transcended",
    era: "end",
    humanWorkPercent: 2,
    icon: "✨",
    details: [
      "Universal prosperity achieved",
      "Humans pursue art, exploration, connection",
      "AI assists in solving existential risks",
      "New frontiers: space, consciousness, creation"
    ]
  }
];

function TimelineNode({ event, index, isVisible }: { event: TimelineEvent; index: number; isVisible: boolean }) {
  const isLeft = index % 2 === 0;

  const eraColors = {
    present: 'bg-orange',
    near: 'bg-orange-light',
    mid: 'bg-blue-light',
    far: 'bg-blue',
    end: 'bg-black'
  };

  const eraBorderColors = {
    present: 'border-orange',
    near: 'border-orange-light',
    mid: 'border-blue-light',
    far: 'border-blue',
    end: 'border-black'
  };

  return (
    <div className={`flex items-center w-full mb-8 md:mb-16 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      {/* Content Card */}
      <div
        className={`w-full md:w-5/12 ${isVisible ? (isLeft ? 'animate-slide-in-left' : 'animate-slide-in-right') : 'opacity-0'}`}
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className={`milestone-card glass rounded-2xl p-6 border-l-4 ${eraBorderColors[event.era]}`}>
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{event.icon}</span>
              <div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full text-white ${eraColors[event.era]}`}>
                  {event.year} {event.quarter && `· ${event.quarter}`}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-dark">Human Work</div>
              <div className="text-lg font-bold text-blue">{event.humanWorkPercent}%</div>
            </div>
          </div>

          {/* Title & Description */}
          <h3 className="text-xl font-bold text-black mb-2">{event.title}</h3>
          <p className="text-gray-dark text-sm leading-relaxed mb-4">{event.description}</p>

          {/* Impact Badge */}
          <div className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${eraColors[event.era]} text-white mb-4`}>
            {event.impact}
          </div>

          {/* Details */}
          {event.details && (
            <ul className="space-y-1">
              {event.details.map((detail, i) => (
                <li key={i} className="text-xs text-gray flex items-start gap-2">
                  <span className={`${eraColors[event.era]} w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0`}></span>
                  {detail}
                </li>
              ))}
            </ul>
          )}

          {/* Progress Bar */}
          <div className="mt-4 pt-4 border-t border-beige-dark">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-dark">Automation Level</span>
              <span className="font-bold text-blue">{100 - event.humanWorkPercent}%</span>
            </div>
            <div className="h-2 bg-beige-dark rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${eraColors[event.era]}`}
                style={{ width: isVisible ? `${100 - event.humanWorkPercent}%` : '0%' }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Center Line Node */}
      <div className="hidden md:flex w-2/12 justify-center">
        <div
          className={`w-6 h-6 rounded-full ${eraColors[event.era]} border-4 border-beige shadow-lg z-10 ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}
          style={{ animationDelay: `${index * 0.1 + 0.2}s` }}
        ></div>
      </div>

      {/* Empty space for alternating layout */}
      <div className="hidden md:block w-5/12"></div>
    </div>
  );
}

function ProgressIndicator({ scrollProgress }: { scrollProgress: number }) {
  const currentEvent = timelineData.find((_, i) => {
    const progress = (i / (timelineData.length - 1)) * 100;
    const nextProgress = ((i + 1) / (timelineData.length - 1)) * 100;
    return scrollProgress >= progress && scrollProgress < nextProgress;
  }) || timelineData[timelineData.length - 1];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-blue">{currentEvent.year}</span>
          <span className="text-sm text-gray-dark">{currentEvent.title}</span>
          <span className="text-sm font-bold text-orange">{currentEvent.humanWorkPercent}% Human Work</span>
        </div>
        <div className="h-1 bg-beige-dark rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-orange via-blue-light to-black rounded-full transition-all duration-300"
            style={{ width: `${scrollProgress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleEvents, setVisibleEvents] = useState<Set<number>>(new Set());
  const timelineRef = useRef<HTMLDivElement>(null);
  const eventRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = eventRefs.current.findIndex(ref => ref === entry.target);
          if (entry.isIntersecting && index !== -1) {
            setVisibleEvents(prev => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -100px 0px' }
    );

    eventRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-beige">
      <ProgressIndicator scrollProgress={scrollProgress} />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-beige-dark/50 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6 animate-fade-in-up">
            <span className="inline-block px-4 py-2 bg-orange/10 text-orange font-semibold rounded-full text-sm mb-6">
              2025 → 2040
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <span className="gradient-text">The End of Work</span>
            <br />
            <span className="text-black">As We Know It</span>
          </h1>

          <p className="text-xl text-gray-dark max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            A timeline of how AI agents and robots will transform economic productivity,
            from augmenting human workers to eventually replacing the need for human labor entirely.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="glass rounded-xl px-6 py-3">
              <div className="text-2xl font-bold text-orange">95%</div>
              <div className="text-xs text-gray-dark">Human Work Today</div>
            </div>
            <div className="glass rounded-xl px-6 py-3">
              <div className="text-2xl font-bold text-blue">2%</div>
              <div className="text-xs text-gray-dark">Human Work 2040</div>
            </div>
            <div className="glass rounded-xl px-6 py-3">
              <div className="text-2xl font-bold text-black">15 yrs</div>
              <div className="text-xs text-gray-dark">Until Transformation</div>
            </div>
          </div>

          <a
            href="#timeline"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-blue transition-colors animate-fade-in-up"
            style={{ animationDelay: '0.8s' }}
          >
            Explore the Timeline
            <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="py-20 px-4" ref={timelineRef}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              <span className="gradient-text-dark">The Timeline</span>
            </h2>
            <p className="text-gray-dark max-w-xl mx-auto">
              From AI assistants to full automation—the milestones that will reshape humanity&apos;s relationship with work.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Center Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full timeline-line rounded-full"></div>

            {/* Events */}
            {timelineData.map((event, index) => (
              <div
                key={index}
                ref={(el) => { eventRefs.current[index] = el; }}
              >
                <TimelineNode
                  event={event}
                  index={index}
                  isVisible={visibleEvents.has(index)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-beige to-beige-dark">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 gradient-text">What This Means</h2>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="glass rounded-2xl p-6">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="font-bold text-lg mb-2 text-black">Creative Freedom</h3>
              <p className="text-gray-dark text-sm">
                Humans free to pursue art, music, writing, and creative endeavors without economic pressure.
              </p>
            </div>
            <div className="glass rounded-2xl p-6">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-bold text-lg mb-2 text-black">Human Connection</h3>
              <p className="text-gray-dark text-sm">
                More time for relationships, community, and meaningful human interaction.
              </p>
            </div>
            <div className="glass rounded-2xl p-6">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="font-bold text-lg mb-2 text-black">Global Abundance</h3>
              <p className="text-gray-dark text-sm">
                AI and robotics solve resource scarcity, enabling prosperity for all humanity.
              </p>
            </div>
          </div>

          <div className="glass-dark rounded-2xl p-8">
            <blockquote className="text-xl italic text-gray-dark mb-4">
              &ldquo;The question is not whether AI will transform work, but how we will transform ourselves in response.&rdquo;
            </blockquote>
            <p className="text-sm text-gray">— The defining challenge of our generation</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">The Future is Coming</h3>
          <p className="text-gray-light mb-6">
            This timeline is speculative but grounded in current AI research trends and expert predictions.
          </p>
          <div className="flex justify-center gap-4 text-sm text-gray">
            <span>Built with Next.js</span>
            <span>•</span>
            <span>Inspired by AI 2027</span>
            <span>•</span>
            <span>2025</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
