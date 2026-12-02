import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#F5F3EF] py-24 sm:py-28 lg:py-36 text-[#191919]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-4">
          <p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#B99A6B]">
            <span className="inline-block h-px w-6 bg-[#B99A6B]" aria-hidden="true" />
            <span>Questions &amp; Answers</span>
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#191919]">
            Everything
            <span className="block italic font-light text-[#77736D]">You Need to Know.</span>
          </h2>
          <p className="mt-5 text-sm font-light leading-relaxed text-[#77736D]">
            Clear details on how Flashlyy works, package options, and how to reserve your date
            directly over WhatsApp.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-[#191919]/15">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id} className="border-b border-[#191919]/15">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#B99A6B]"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-serif text-base italic text-[#B99A6B]">
                          0{index + 1}
                        </span>
                        <span className="font-serif text-xl sm:text-2xl font-normal text-[#191919]">
                          {item.question}
                        </span>
                      </span>

                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#B99A6B]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={1.75} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={1.75} />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-7 pl-9 pr-4 text-sm sm:text-base font-light leading-relaxed text-[#77736D]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
