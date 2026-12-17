import React from 'react';
import { Helmet } from 'react-helmet-async';
import { timingsAndHolidays, googleMapUrl, contactDetails } from '@/Components/Shared/Consts';
import SectionWrapper from '../SectionWrapper';

const Contact: React.FC = () => {
    const visitRows = [
        { label: 'Neonatal & pediatric OPD', value: timingsAndHolidays.neonatalPediatricOPD },
        { label: 'Obstetrics & gynaecology OPD', value: timingsAndHolidays.obstetricsGynecologyOPD },
        { label: 'Sunday', value: timingsAndHolidays.sunday },
        { label: 'General holidays', value: timingsAndHolidays.generalHolidays },
        { label: 'Spot appointments', value: timingsAndHolidays.appointmentsOnSpot },
        { label: 'Phone appointments', value: timingsAndHolidays.appointmentsPhone },
    ];

    return (
        <>
            <Helmet>
                <title>Mavintop | Mavintop Hospital Davanagere - Maternal &amp; Child Health, Infertility Care</title>
                <meta name="description" content="Mavintop Hospital (mavintop) in Davanagere, Karnataka, is the top choice for maternal and child health, infertility care, gynecology, pediatrics, and advanced medical services. Trusted since 2010. Visit https://www.mavintophospital.com/ for the best care." />
                <meta name="robots" content="index, follow" />
            </Helmet>
            <SectionWrapper id="contact">
                <div className="container mx-auto w-full animate-fadeInUp">
                    <div className="mb-8 text-center sm:mb-10">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#128ef3]">Visit or call</p>
                        <h1 className="font-display text-4xl font-bold tracking-tight text-[#18324f] sm:text-6xl">Contact Us</h1>
                    </div>

                    <div className="grid w-full gap-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6">
                        <div className="overflow-hidden rounded-[1.75rem] border border-[#dfeaf4] bg-white shadow-[0_20px_55px_rgba(29,77,133,0.08)]">
                            <div className="flex items-center justify-between border-b border-[#e8f0f7] px-5 py-5 sm:px-7">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#128ef3]">Plan your visit</p>
                                    <h2 className="mt-1 text-2xl font-bold text-[#18324f]">Timings &amp; holidays</h2>
                                </div>
                                <span className="hidden rounded-full bg-[#edf7ff] px-3 py-2 text-xs font-bold text-[#1d4d85] sm:block">
                                    Emergency · 24 × 7
                                </span>
                            </div>

                            <dl className="divide-y divide-[#edf3f8] px-5 sm:px-7">
                                {visitRows.map((row) => (
                                    <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-[0.82fr_1.18fr] sm:gap-5">
                                        <dt className="text-sm font-bold text-[#1d4d85]">{row.label}</dt>
                                        <dd className="text-sm leading-relaxed text-[#52677d]">{row.value}</dd>
                                    </div>
                                ))}
                            </dl>

                            <div className="grid gap-3 border-t border-[#e8f0f7] bg-[#f7fbff] p-5 sm:grid-cols-[0.9fr_1.1fr] sm:p-6">
                                <a
                                    href={`mailto:${timingsAndHolidays.email}`}
                                    className="group flex min-w-0 items-center gap-3 rounded-2xl border border-[#dfeaf4] bg-white p-3 hover:border-[#75c6fc] hover:shadow-md"
                                >
                                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#edf6ff] text-[#128ef3]" aria-hidden="true">
                                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2"><path d="M3 6.5h18v11H3z"/><path d="m3 7 9 7 9-7"/></svg>
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-xs font-bold uppercase tracking-wider text-[#64748b]">Email</span>
                                        <span className="mt-0.5 block break-all text-sm font-bold text-[#1d4d85] group-hover:text-[#128ef3]">{timingsAndHolidays.email}</span>
                                    </span>
                                </a>
                                <div className="min-w-0 rounded-2xl border border-[#dfeaf4] bg-white p-3">
                                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#64748b]">Call us</p>
                                    <div className="grid grid-cols-1 gap-1.5 min-[560px]:grid-cols-2 lg:grid-cols-1 min-[1280px]:grid-cols-2">
                                        {contactDetails.phoneNumbers.map((number) => (
                                            <a
                                                key={number}
                                                href={`tel:${number.replace(/[^\d+]/g, '')}`}
                                                className="inline-flex min-h-[40px] items-center rounded-lg bg-[#f4f9fd] px-2 text-xs font-bold tracking-tight text-[#1d4d85] hover:bg-[#e9f5ff] hover:text-[#128ef3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128ef3]"
                                            >
                                                <svg className="mr-1.5 h-3 w-3 shrink-0 text-[#128ef3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                                    <path d="M7.2 3h3l1.2 4.4-2 1.5a15 15 0 0 0 5.7 5.7l1.5-2 4.4 1.2v3c0 2.2-1.8 4-4 4C10.2 20.8 3.2 13.8 3.2 7c0-2.2 1.8-4 4-4Z" />
                                                </svg>
                                                {number}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-[#dfeaf4] bg-white shadow-[0_20px_55px_rgba(29,77,133,0.08)]">
                            <div className="flex items-end justify-between gap-4 px-5 py-5 sm:px-7">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#128ef3]">Mavintop Hospital</p>
                                    <h2 className="mt-1 text-2xl font-bold text-[#18324f]">Our Location</h2>
                                </div>
                                <a
                                    href="https://maps.google.com/?cid=4264543324799771954"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="shrink-0 rounded-xl border border-[#dfeaf4] px-3 py-2 text-xs font-bold text-[#1d4d85] hover:border-[#128ef3] hover:text-[#128ef3]"
                                >
                                    Directions
                                </a>
                            </div>
                            <div className="relative mx-5 mb-5 min-h-[280px] flex-1 aspect-[4/3] overflow-hidden rounded-2xl border border-[#dfeaf4] bg-[#eef5fb] sm:mx-7 sm:mb-7 lg:min-h-[390px] lg:aspect-auto">
                                <iframe
                                    src={googleMapUrl}
                                    className="absolute inset-0 h-full w-full"
                                    style={{ border: 0 }}
                                    allowFullScreen={true}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Mavintop Hospital location on Google Maps"
                                />
                            </div>
                            <div className="border-t border-[#e8f0f7] px-5 py-4 sm:px-7">
                                <p className="text-sm font-semibold text-[#52677d]">Shamanur Road, Davanagere – 577004</p>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
};

export default Contact;