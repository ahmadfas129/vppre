"use client";

import { useState } from "react";

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Starter Plan",
      price: 19,
      features: [
        "Basic renewable energy platform access",
        "Limited analytics dashboard",
        "Email support",
        "Up to 100 kW capacity",
        "Basic market data"
      ],
      priceId: "price_starter"
    },
    {
      name: "Professional Plan",
      price: 49,
      popular: true,
      features: [
        "Advanced energy analytics",
        "Energy trading tools",
        "Priority email support",
        "Up to 1 MW capacity",
        "Real-time market data",
        "API access",
        "Custom reports"
      ],
      priceId: "price_professional"
    },
    {
      name: "Enterprise Plan",
      price: 99,
      features: [
        "Full virtual power plant features",
        "Energy market automation tools",
        "Priority support (24/7)",
        "Unlimited capacity",
        "Advanced AI optimization",
        "Dedicated account manager",
        "Custom integrations",
        "White-label options"
      ],
      priceId: "price_enterprise"
    }
  ];

  return (
    <div className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-textPrimary mb-6">
            Pricing Plans
          </h1>
          <p className="text-xl md:text-2xl text-textSecondary mb-8">
            Choose the perfect plan for your energy needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-20">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-xl p-8 lg:p-10 relative transition-all duration-300 hover:shadow-2xl ${
                plan.popular ? "ring-4 ring-primary scale-105 md:scale-110 z-10" : "hover:scale-105"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl lg:text-3xl font-bold text-textPrimary mb-6 mt-2">{plan.name}</h3>
              <div className="mb-8">
                <span className="text-5xl lg:text-6xl font-extrabold text-primary">${plan.price}</span>
                <span className="text-textSecondary text-lg ml-2">/ month</span>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-primary mr-2 mt-1">✓</span>
                    <span className="text-textSecondary">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`/api/stripe/checkout?plan=${plan.priceId}`}
                className={`block w-full text-center py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl ${
                  plan.popular
                    ? "bg-gradient-to-r from-primary to-secondary text-white hover:shadow-2xl transform hover:-translate-y-1"
                    : "bg-light text-primary hover:bg-primary hover:text-white border-2 border-primary"
                }`}
              >
                Subscribe Now →
              </a>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-light to-white p-10 lg:p-12 rounded-2xl shadow-lg mb-20">
          <h2 className="text-3xl font-bold text-textPrimary mb-8 text-center">
            All Plans Include
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="text-5xl mb-4">🔒</div>
              <p className="font-bold text-textPrimary text-lg mb-2">Secure Platform</p>
              <p className="text-sm text-textSecondary">Bank-grade security</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="text-5xl mb-4">📊</div>
              <p className="font-bold text-textPrimary text-lg mb-2">Analytics Dashboard</p>
              <p className="text-sm text-textSecondary">Real-time insights</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="text-5xl mb-4">🌍</div>
              <p className="font-bold text-textPrimary text-lg mb-2">Global Markets</p>
              <p className="text-sm text-textSecondary">Access worldwide</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="text-5xl mb-4">⚡</div>
              <p className="font-bold text-textPrimary text-lg mb-2">Fast Processing</p>
              <p className="text-sm text-textSecondary">Real-time trading</p>
            </div>
          </div>
        </div>

        <div className="mt-20 text-center bg-gradient-to-r from-primary to-secondary text-white py-16 px-8 rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-lg mb-8 opacity-95 max-w-2xl mx-auto">
            Contact our sales team for enterprise solutions tailored to your specific needs
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-primary font-bold px-10 py-4 rounded-xl hover:bg-light transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Contact Sales →
          </a>
        </div>
      </div>
    </div>
  );
}
