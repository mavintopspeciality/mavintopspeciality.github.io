import React, { useState } from 'react';
import SocialsDiv from '../Socials/SocialsDiv';
import Input from '../UI/Input';

const ContactDiv = () => {
  const [email, setEmail] = useState('');

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:mavintophospital@gmail.com?subject=Contact&body=Email: ${email}`;
  };

  return (
    <div className="mx-auto w-full max-w-sm space-y-4 rounded-[1.5rem] border border-[#dfeaf4] bg-white/90 p-5 shadow-[0_16px_40px_rgba(29,77,133,0.08)] md:mx-0 sm:p-6">
      <p className="text-lg font-bold leading-snug text-[#18324f]">Talk with our care team</p>
      <p className="text-sm leading-relaxed text-[#64748b]">Share your email and continue the conversation securely.</p>
      <form onSubmit={handleSubmit} className="flex flex-col items-stretch space-y-3">
        <label htmlFor="footer-email" className="text-xs font-bold uppercase tracking-[0.12em] text-[#52677d]">Email address</label>
        <Input
          id="footer-email"
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={handleEmailChange}
          className="w-full rounded-xl border border-[#d6e5f2] p-3 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          type="submit"
          className="mt-2 min-h-11 rounded-full bg-[#128ef3] px-5 py-3 font-bold text-white shadow-[0_10px_24px_rgba(18,142,243,0.20)] transition-all hover:-translate-y-0.5 hover:bg-[#0d78cd]"
        >
          Send Email
        </button>
      </form>
      <SocialsDiv />
    </div>
  );
};

export default ContactDiv;
