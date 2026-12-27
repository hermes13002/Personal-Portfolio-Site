import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Copy, Check, FileText } from 'lucide-react';

const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('soaresayoigbala@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full w-full flex flex-col justify-center px-4 sm:px-6 py-6">
      <div className="max-w-5xl w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <span className="font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-acid text-ink border-2 border-ink shadow-brutal-sm inline-block mb-2">
            05 // Contact
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink dark:text-paper">
            Let&apos;s Build Something Useful
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Quick Info + CV/Resume */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="nb-card p-5 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-acid border-2 border-ink text-ink shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-ink/60 dark:text-paper/60">Email</p>
                    <p className="font-semibold text-sm text-ink dark:text-paper break-all">
                      soaresayoigbala@gmail.com
                    </p>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  type="button"
                  title="Copy email"
                  className="nb-btn-secondary p-2 shrink-0"
                >
                  {copied ? <Check size={14} className="text-acid-deep dark:text-acid" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-paper dark:bg-coal border-2 border-ink dark:border-paper/70 shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="font-mono text-xs text-ink/60 dark:text-paper/60">Phone</p>
                  <p className="font-semibold text-sm text-ink dark:text-paper">+234-9031945519</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-paper dark:bg-coal border-2 border-ink dark:border-paper/70 shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="font-mono text-xs text-ink/60 dark:text-paper/60">Location</p>
                  <p className="font-semibold text-sm text-ink dark:text-paper">Lagos State, Nigeria</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://drive.google.com/drive/folders/1j2TLer4HnnfWMka0up0Fx3StYxYLZp6w?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn-primary px-4 py-3 text-xs sm:text-sm"
              >
                <FileText size={16} />
                View CV
              </a>
              <a
                href="https://drive.google.com/drive/folders/1oclMI1xZ1lWiZyq5DgFvl3Id3RZ19Zc2?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn-secondary px-4 py-3 text-xs sm:text-sm"
              >
                <FileText size={16} />
                Resume
              </a>
            </div>
          </motion.div>

          {/* Right: FormSubmit Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="lg:col-span-7 nb-card p-5"
          >
            <form
              action="https://formsubmit.co/88dde659006797ca4bb5666440cf0af8"
              method="POST"
              className="space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="nb-name" className="block font-mono text-xs font-bold mb-1">
                    Name
                  </label>
                  <input
                    id="nb-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Ada Lovelace"
                    className="w-full px-3 py-2 bg-paper dark:bg-coal border-2 border-ink dark:border-paper/70 text-sm focus:outline-none focus:ring-2 focus:ring-acid"
                  />
                </div>
                <div>
                  <label htmlFor="nb-email" className="block font-mono text-xs font-bold mb-1">
                    Email
                  </label>
                  <input
                    id="nb-email"
                    name="email"
                    type="email"
                    required
                    placeholder="ada@example.com"
                    className="w-full px-3 py-2 bg-paper dark:bg-coal border-2 border-ink dark:border-paper/70 text-sm focus:outline-none focus:ring-2 focus:ring-acid"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="nb-subject" className="block font-mono text-xs font-bold mb-1">
                  Subject
                </label>
                <input
                  id="nb-subject"
                  name="subject"
                  type="text"
                  placeholder="Mobile app / AI project"
                  className="w-full px-3 py-2 bg-paper dark:bg-coal border-2 border-ink dark:border-paper/70 text-sm focus:outline-none focus:ring-2 focus:ring-acid"
                />
              </div>

              <div>
                <label htmlFor="nb-message" className="block font-mono text-xs font-bold mb-1">
                  Message
                </label>
                <textarea
                  id="nb-message"
                  name="message"
                  rows={3}
                  required
                  placeholder="Tell me what you're building..."
                  className="w-full px-3 py-2 bg-paper dark:bg-coal border-2 border-ink dark:border-paper/70 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-acid"
                />
              </div>

              <button type="submit" className="nb-btn-primary w-full py-2.5 text-sm">
                Send Message
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
