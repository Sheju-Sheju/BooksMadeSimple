import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { POLICY_DOCUMENTS, type PolicyKey } from '../data/faqAndPolicies';

interface PolicyPageProps {
  policyKey: PolicyKey;
  onBackHome: () => void;
}

export const PolicyPage: React.FC<PolicyPageProps> = ({
  policyKey,
  onBackHome,
}) => {
  const doc = POLICY_DOCUMENTS[policyKey];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-300 hover:text-white cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        Back to Home
      </button>

      <div className="mt-6 pb-8 border-b border-slate-800">
        <p className="text-xs font-medium text-slate-400">
          Last updated: {doc.lastUpdated}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
          {doc.title}
        </h1>
        <p className="mt-3 text-base text-slate-300 leading-relaxed">
          {doc.summary}
        </p>
      </div>

      <div className="mt-8 space-y-8">
        {doc.sections.map((section) => (
          <section
            key={section.heading}
            className="rounded-xl bg-[#17243A] border border-slate-700/70 p-6"
          >
            <h2 className="text-lg font-bold text-white">{section.heading}</h2>
            <div className="mt-3 space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
