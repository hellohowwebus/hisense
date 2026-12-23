import React, { useState } from 'react';
import { MessageSquare, Mail, X, Send, CheckCircle2, Phone } from 'lucide-react';

interface FloatingInquiryBarProps {
  onOpenRfq: () => void;
  onNavigateContact: () => void;
}

export const FloatingInquiryBar: React.FC<FloatingInquiryBarProps> = ({
  onOpenRfq,
  onNavigateContact,
}) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setMessageText('');
      setChatOpen(false);
    }, 2000);
  };

  return (
    <>
      {/* Right Edge Vertical Action Rail matching Video frame_00–frame_33 */}
      <div className="hidden md:flex fixed right-3 top-1/3 z-40 flex-col bg-white rounded-lg border border-slate-200/90 shadow-[0_6px_22px_rgba(0,0,0,0.08)] divide-y divide-slate-100 overflow-hidden">
        <button
          onClick={onOpenRfq}
          className="w-16 py-3 px-1.5 bg-white hover:bg-blue-50/80 text-slate-600 hover:text-[#0f5298] flex flex-col items-center gap-1.5 text-center transition cursor-pointer"
          title="Contact Supplier"
        >
          <Mail className="w-5 h-5 text-[#0f5298]" />
          <span className="text-[10px] font-medium leading-tight">Contact Supplier</span>
        </button>

        <button
          onClick={() => setChatOpen(true)}
          className="w-16 py-3 px-1.5 bg-white hover:bg-blue-50/80 text-slate-600 hover:text-[#0f5298] flex flex-col items-center gap-1.5 text-center transition cursor-pointer"
          title="Chat Now!"
        >
          <MessageSquare className="w-5 h-5 text-[#0f5298]" />
          <span className="text-[10px] font-medium leading-tight">Chat Now!</span>
        </button>
      </div>

      {/* Bottom Right Messages Dock matching Video */}
      <div className="fixed bottom-0 right-6 z-40">
        {!chatOpen ? (
          <button
            onClick={() => setChatOpen(true)}
            className="px-5 py-2.5 rounded-t-lg bg-white hover:bg-slate-50 text-slate-800 border border-b-0 border-slate-200 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] flex items-center gap-2 text-xs font-semibold transition cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-slate-700" />
            <span>Messages</span>
          </button>
        ) : (
          <div className="w-80 sm:w-96 rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-[#0f2a44] text-white px-4 py-3 flex items-center justify-between">
              <div>
                <div className="text-xs font-black">Hisense International Export Desk</div>
                <div className="text-[10px] text-cyan-300">CEO Mr. Hafiz Asif Ali · +92 321-8000560</div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer"
                aria-label="Close message panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {sent ? (
              <div className="p-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <div className="text-sm font-bold text-[#0f2a44]">Inquiry Queued</div>
                <p className="text-xs text-slate-500">
                  Our Lahore Multan Road export team will respond via email &amp; WhatsApp shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSend} className="p-4 space-y-3">
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="Your business email..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-cyan-600"
                />
                <textarea
                  required
                  rows={3}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Enter product name, quantity, or OEM tender inquiry..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-cyan-600 resize-none"
                />
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setChatOpen(false);
                      onNavigateContact();
                    }}
                    className="text-[11px] font-bold text-slate-500 hover:text-cyan-700 flex items-center gap-1 cursor-pointer"
                  >
                    <Phone className="w-3 h-3" /> Full Contact Page
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#0f2a44] hover:bg-[#173d63] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Send Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </>
  );
};
