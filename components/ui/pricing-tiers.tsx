import React from 'react';
import { Check } from 'lucide-react';

interface PricingTierProps {
  name: string;
  price: string;
  frequency: string;
  description: string;
  features: string[];
  buttonText: string;
  buttonLink: string;
  isFeatured?: boolean;
}

export const PricingTier = ({
  name,
  price,
  frequency,
  description,
  features,
  buttonText,
  buttonLink,
  isFeatured = false
}: PricingTierProps) => {
  const isPersonal = isFeatured;
  const isComplex = name.toLowerCase().includes("complex");

  const accentColor = isPersonal ? "#f59e0b" : isComplex ? "#e61937" : "#004aad";
  const lipColor = isPersonal 
    ? "bg-gradient-to-r from-[#f59e0b] via-[#fbbf24] to-[#f59e0b]" 
    : isComplex 
    ? "bg-gradient-to-r from-[#e61937] via-[#f43f5e] to-[#e61937]" 
    : "bg-gradient-to-r from-[#004aad] via-[#0066ee] to-[#004aad]";

  const cardClasses = isFeatured
    ? "relative bg-white text-navy-950 rounded-3xl p-8 sm:p-9 flex flex-col w-full border-2 border-[#f59e0b] shadow-[0_20px_50px_rgba(245,158,11,0.12)] group transform md:-translate-y-4 pressable-lift z-10"
    : "relative bg-white text-navy-950 rounded-3xl p-8 flex flex-col w-full border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 pressable-lift overflow-hidden group";

  const buttonClasses = isFeatured
    ? "w-full py-4 mt-8 font-bold rounded-2xl text-center text-white bg-gradient-to-r from-[#004aad] to-[#0066ee] shadow-lg shadow-[#004aad]/25 hover:shadow-xl hover:from-[#003882] hover:to-[#0052cc] active:scale-[0.98] transition-all pressable-lift btn-shimmer"
    : isComplex
    ? "w-full py-3.5 mt-8 font-bold rounded-2xl text-center text-[#e61937] bg-red-50/90 border border-red-200/80 hover:bg-[#e61937] hover:text-white active:scale-[0.98] transition-all shadow-xs pressable-lift"
    : "w-full py-3.5 mt-8 font-bold rounded-2xl text-center text-[#004aad] bg-blue-50/90 border border-blue-200/80 hover:bg-[#004aad] hover:text-white active:scale-[0.98] transition-all shadow-xs pressable-lift";

  return (
    <div className={cardClasses}>
      {/* Top Brand Spectrum Lip Accent */}
      <div className={`absolute top-0 inset-x-0 h-1.5 ${lipColor}`} />
      
      {isFeatured && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#f59e0b] to-[#d97706] text-white px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase select-none shadow-md z-20 flex items-center gap-1.5">
          <span>★</span> Most Requested
        </div>
      )}

      <h3 className="text-xl sm:text-2xl font-bold text-navy-950 font-display">{name}</h3>
      
      <div className="flex items-baseline mt-4">
        <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-navy-950 font-display">{price}</span>
        <span className="ml-2 text-sm font-semibold text-slate-500">{frequency}</span>
      </div>
      
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>
      
      <ul className="mt-8 space-y-3.5 flex-1 border-t border-slate-100 pt-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <div 
              className="mt-0.5 rounded-full p-1 shrink-0"
              style={{ 
                backgroundColor: `${accentColor}15`,
                color: accentColor 
              }}
            >
              <Check className="w-3.5 h-3.5" />
            </div>
            <span className="text-sm font-medium text-slate-700">{feature}</span>
          </li>
        ))}
      </ul>
      
      <a href={buttonLink} className={buttonClasses}>
        {buttonText}
      </a>
    </div>
  );
};

interface PricingSectionProps {
  data: {
    title: string;
    subtitle: string;
    plans: Array<{
      id: string;
      name: string;
      price: string;
      frequency: string;
      description: string;
      features: string[];
      buttonText: string;
      buttonLink: string;
      isFeatured?: boolean;
    }>;
  };
}

export const PricingSection = ({ data }: PricingSectionProps) => {
  return (
    <div className="pricing-section w-full">
      <div className="text-center max-w-4xl mx-auto mb-16 relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#004aad] bg-blue-50/90 border border-blue-200/70 shadow-xs mb-5">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#004aad]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#e61937]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
          </span>
          <span>Fixed &amp; Transparent Scottish Rates</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl mb-4 font-display">
          Transparent &amp; Competitive{" "}
          <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">
            Pricing
          </span>
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto font-normal">{data.subtitle}</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full items-stretch justify-center relative">
        {data.plans.map((plan) => (
          <PricingTier key={plan.id} {...plan} />
        ))}
      </div>
    </div>
  );
};

export default PricingSection;
