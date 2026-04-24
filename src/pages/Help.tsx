import { useState } from "react";
import { ChevronDown, ChevronUp, MessageCircle, Book, Mail } from "lucide-react";

const FAQS = [
  {
    q: "How do I reset my password?",
    a: "Navigate to the login page and click 'Forgot password'. Enter your email and we'll send you a reset link within a few minutes.",
  },
  {
    q: "Can I change my email address?",
    a: "Yes, go to Settings → Personal Information and update your email. You'll receive a verification email to confirm the change.",
  },
  {
    q: "How do I invite team members?",
    a: "Open the Team page and click 'Invite member'. Enter their email address and choose a role. They'll receive an invitation email.",
  },
  {
    q: "Where can I see my billing information?",
    a: "Billing details are available under Settings → Billing. You can view invoices, update payment methods, and manage your subscription.",
  },
  {
    q: "Is there a mobile app?",
    a: "A mobile app is currently in development. Sign up for our newsletter to be notified when it launches.",
  },
];

export default function Help() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Help Center</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Find answers and get support</p>
      </div>

      {/* Quick links */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { icon: Book, title: "Documentation", desc: "Browse guides and API references", color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/20" },
          { icon: MessageCircle, title: "Live Chat", desc: "Talk to a support agent", color: "text-green-500", bg: "bg-green-50 dark:bg-green-900/20" },
          { icon: Mail, title: "Email Support", desc: "support@reactapp.example", color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-900/20" },
        ].map((item) => (
          <button
            key={item.title}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 text-left hover:shadow-md transition-shadow space-y-2"
          >
            <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center`}>
              <item.icon size={18} className={item.color} />
            </div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.title}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</p>
          </button>
        ))}
      </div>

      {/* FAQ */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50"
              >
                <span className="font-medium text-gray-900 dark:text-gray-100 text-sm">{faq.q}</span>
                {open === i ? (
                  <ChevronUp size={16} className="text-gray-400 shrink-0" />
                ) : (
                  <ChevronDown size={16} className="text-gray-400 shrink-0" />
                )}
              </button>
              {open === i && (
                <div className="px-5 pb-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-50 dark:border-gray-800 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
