// 'use client';

// import { useEffect, useState } from 'react';
// import { useSearchParams } from 'next/navigation';
// import {
//   IconBuilding,
//   IconCalendar,
//   IconCheck,
//   IconClock,
//   IconMail,
//   IconMapPin,
//   IconSend,
//   IconWorld,
// } from '@tabler/icons-react';

// import ScheduleMeeting from './MeetingSchedule';

// const INITIAL_FORM = {
//   firstName: '',
//   lastName: '',
//   email: '',
//   phone: '',
//   company: '',
//   jobTitle: '',
//   services: [],
//   message: '',
// };

// const SERVICES = [
//   'Web Development',
//   'UI/UX Design',
//   'Digital Marketing',
//   'Brand Strategy',
//   'E-commerce Solutions',
//   'Cloud Solutions',
// ];

// const FIELDS = [
//   { id: 'firstName', label: 'First Name', type: 'text', required: true },
//   { id: 'lastName', label: 'Last Name', type: 'text', required: true },
//   { id: 'email', label: 'Business Email', type: 'email', required: true },
//   { id: 'company', label: 'Company Name', type: 'text', required: true },
//   { id: 'jobTitle', label: 'Job Title', type: 'text', required: true },
// ];

// const CONTACT_INFO = {
//   company: 'Your Company',
//   address: '123 Business Avenue, Pune, Maharashtra 411001, India',
//   emails: [
//     { label: 'General Enquiries', value: 'hello@example.com' },
//     { label: 'Business Enquiries', value: 'business@example.com' },
//   ],
//   phones: [{ label: 'Phone Number', value: '+91 00000 00000' }],
//   offices: [
//     {
//       region: 'Asia Pacific',
//       location: 'Pune, India',
//       address: 'Supporting businesses across the Asia Pacific region.',
//     },
//     {
//       region: 'Europe',
//       location: 'Regional Support',
//       address: 'Remote consultations for clients across Europe.',
//     },
//     {
//       region: 'North America',
//       location: 'Regional Support',
//       address: 'Remote consultations for clients across North America.',
//     },
//   ],
// };

// export default function Contact() {
//   const searchParams = useSearchParams();
//   const requestedTab = searchParams.get('type');

//   const [activeTab, setActiveTab] = useState(requestedTab === 'schedule' ? 'schedule' : 'contact');

//   const [formData, setFormData] = useState(INITIAL_FORM);
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState(null);

//   useEffect(() => {
//     if (requestedTab === 'schedule' || requestedTab === 'contact') {
//       // eslint-disable-next-line react-hooks/set-state-in-effect
//       setActiveTab(requestedTab);
//     }
//   }, [requestedTab]);

//   const tabs = [
//     {
//       id: 'contact',
//       label: 'Send a Message',
//       icon: IconMail,
//     },
//     {
//       id: 'schedule',
//       label: 'Schedule Meeting',
//       icon: IconCalendar,
//     },
//   ];

//   const handleChange = (e) => {
//     const { id, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [id]: value,
//     }));

//     if (errors[id]) {
//       setErrors((prev) => ({
//         ...prev,
//         [id]: '',
//       }));
//     }
//   };

//   const toggleService = (service) => {
//     setFormData((prev) => ({
//       ...prev,
//       services: prev.services.includes(service)
//         ? prev.services.filter((item) => item !== service)
//         : [...prev.services, service],
//     }));
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.firstName.trim()) {
//       newErrors.firstName = 'First name is required';
//     }

//     if (!formData.lastName.trim()) {
//       newErrors.lastName = 'Last name is required';
//     }

//     if (!formData.email.trim()) {
//       newErrors.email = 'Email is required';
//     } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
//       newErrors.email = 'Please enter a valid email address';
//     }

//     if (!formData.phone.trim()) {
//       newErrors.phone = 'Phone number is required';
//     }

//     if (!formData.company.trim()) {
//       newErrors.company = 'Company name is required';
//     }

//     if (!formData.jobTitle.trim()) {
//       newErrors.jobTitle = 'Job title is required';
//     }

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitStatus(null);

//     if (!validateForm()) return;

//     setIsSubmitting(true);

//     const { email, ...restOfData } = formData;

//     const payload = {
//       email,
//       data: {
//         ...restOfData,
//       },
//     };

//     try {
//       const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '');

//       if (!baseUrl) {
//         throw new Error('API base URL is not configured.');
//       }

//       const response = await fetch(`${baseUrl}/contacts`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           ...(process.env.NEXT_PUBLIC_FRONTEND_API_TOKEN && {
//             'x-api-token': process.env.NEXT_PUBLIC_FRONTEND_API_TOKEN,
//           }),
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!response.ok) {
//         throw new Error(`Request failed with status ${response.status}`);
//       }

//       setSubmitStatus('success');
//       setFormData(INITIAL_FORM);
//       setErrors({});
//     } catch (error) {
//       console.error('Contact form submission error:', error);
//       setSubmitStatus('error');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <main className="content-container section-padding overflow-hidden">
//       <section className="relative mb-12 grid gap-8 lg:grid-cols-12">
//         <aside className="relative self-start overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-4 lg:p-9">
//           <div
//             className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-[90px]"
//             aria-hidden="true"
//           />

//           <div className="relative z-10">
//             <span className="section-eyebrow">Get in touch</span>

//             <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
//               We&apos;re here to help.
//             </h2>

//             <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
//               Reach out to us and our team will get back to you as soon as possible.
//             </p>

//             {/* HEADQUARTERS */}
//             <div className="mt-8 rounded-2xl border border-border bg-background p-5">
//               <h3 className="mb-5 flex items-center gap-3 text-lg font-semibold text-foreground">
//                 <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                   <IconWorld size={21} stroke={1.8} />
//                 </span>
//                 Headquarters
//               </h3>

//               <p className="font-semibold text-foreground">{CONTACT_INFO.company}</p>

//               <div className="mt-3 flex gap-2 text-sm leading-relaxed text-muted-foreground">
//                 <IconMapPin size={18} className="mt-0.5 shrink-0 text-primary" stroke={1.8} />
//                 <span>{CONTACT_INFO.address}</span>
//               </div>

//               <div className="mt-6 space-y-4">
//                 {CONTACT_INFO.emails.map((item) => (
//                   <div key={item.label} className="flex flex-col gap-1">
//                     <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
//                       {item.label}
//                     </span>

//                     <a
//                       href={`mailto:${item.value}`}
//                       className="text-sm font-semibold break-all text-foreground transition-colors hover:text-primary"
//                     >
//                       {item.value}
//                     </a>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-6 border-t border-border pt-5">
//                 {CONTACT_INFO.phones.map((item) => (
//                   <div key={item.label} className="flex flex-col gap-1">
//                     <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
//                       {item.label}
//                     </span>

//                     <a
//                       href={`tel:${item.value}`}
//                       className="text-sm font-semibold text-foreground transition-colors hover:text-primary"
//                     >
//                       {item.value}
//                     </a>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* GLOBAL LOCATIONS */}
//             <div className="mt-9">
//               <h3 className="mb-4 flex items-center gap-3 text-xl font-semibold text-foreground">
//                 <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted text-primary">
//                   <IconBuilding size={21} stroke={1.8} />
//                 </span>
//                 Global Support
//               </h3>

//               <div className="divide-y divide-border">
//                 {CONTACT_INFO.offices.map((office) => (
//                   <div key={office.region} className="group py-5 first:pt-2">
//                     <div className="flex items-center justify-between gap-3">
//                       <h4 className="font-semibold text-foreground">{office.region}</h4>

//                       <IconWorld
//                         size={17}
//                         className="text-muted-foreground transition-colors group-hover:text-primary"
//                         stroke={1.8}
//                       />
//                     </div>

//                     <p className="mt-1 text-sm font-medium text-primary">{office.location}</p>

//                     <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
//                       {office.address}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* RESPONSE TIME */}
//             <div className="mt-5 flex items-start gap-3 rounded-xl bg-primary/5 p-4">
//               <IconClock size={20} className="mt-0.5 shrink-0 text-primary" stroke={1.8} />

//               <div>
//                 <p className="text-sm font-semibold text-foreground">Quick response</p>
//                 <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
//                   Our team typically responds to enquiries within one business day.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </aside>

//         <div className="overflow-hidden rounded-2xl border border-border bg-card lg:col-span-8">
//           <div className="flex border-b border-border bg-muted/60">
//             {tabs.map((tab) => {
//               const Icon = tab.icon;
//               const isActive = activeTab === tab.id;

//               return (
//                 <button
//                   key={tab.id}
//                   type="button"
//                   onClick={() => setActiveTab(tab.id)}
//                   role="tab"
//                   aria-selected={isActive}
//                   className={`relative flex flex-1 items-center justify-center gap-2 px-3 py-5 text-sm font-semibold transition-colors sm:gap-2.5 sm:px-6 ${
//                     isActive
//                       ? 'bg-background text-primary'
//                       : 'text-muted-foreground hover:bg-background/70 hover:text-foreground'
//                   }`}
//                 >
//                   <Icon size={18} stroke={1.8} />
//                   <span>{tab.label}</span>

//                   {isActive && (
//                     <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-t-full bg-primary" />
//                   )}
//                 </button>
//               );
//             })}
//           </div>

//           {activeTab === 'contact' && (
//             <div className="p-5 sm:p-8 lg:p-10">
//               <form onSubmit={handleSubmit} className="space-y-10">
//                 {/* PERSONAL DETAILS */}
//                 <div>
//                   <h3 className="mb-7 flex items-center gap-3 border-b border-border pb-4 text-lg font-semibold text-foreground">
//                     <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
//                       1
//                     </span>
//                     Personal Details
//                   </h3>

//                   <div className="grid grid-cols-1 gap-x-7 gap-y-7 sm:grid-cols-2">
//                     {FIELDS.map((field) => (
//                       <div key={field.id}>
//                         <label
//                           htmlFor={field.id}
//                           className="mb-2 block text-sm font-medium text-foreground"
//                         >
//                           {field.label}
//                           {field.required && <span className="ml-1 text-primary">*</span>}
//                         </label>

//                         <input
//                           id={field.id}
//                           type={field.type}
//                           value={formData[field.id]}
//                           onChange={handleChange}
//                           placeholder={`Enter your ${field.label.toLowerCase()}`}
//                           autoComplete={
//                             field.id === 'firstName'
//                               ? 'given-name'
//                               : field.id === 'lastName'
//                                 ? 'family-name'
//                                 : field.id === 'email'
//                                   ? 'email'
//                                   : 'off'
//                           }
//                           className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground transition-all outline-none placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/10 ${
//                             errors[field.id] ? 'border-destructive' : 'border-border'
//                           }`}
//                         />

//                         {errors[field.id] && (
//                           <p className="mt-2 text-xs text-destructive">{errors[field.id]}</p>
//                         )}
//                       </div>
//                     ))}

//                     {/* PHONE */}
//                     <div>
//                       <label
//                         htmlFor="phone"
//                         className="mb-2 block text-sm font-medium text-foreground"
//                       >
//                         Phone Number
//                         <span className="ml-1 text-primary">*</span>
//                       </label>

//                       <input
//                         id="phone"
//                         type="tel"
//                         value={formData.phone}
//                         onChange={handleChange}
//                         placeholder="+91 00000 00000"
//                         autoComplete="tel"
//                         className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground transition-all outline-none placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/10 ${
//                           errors.phone ? 'border-destructive' : 'border-border'
//                         }`}
//                       />

//                       {errors.phone && (
//                         <p className="mt-2 text-xs text-destructive">{errors.phone}</p>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* PROJECT DETAILS */}
//                 <div>
//                   <h3 className="mb-7 flex items-center gap-3 border-b border-border pb-4 text-lg font-semibold text-foreground">
//                     <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
//                       2
//                     </span>
//                     Project Details
//                   </h3>

//                   {/* SERVICES */}
//                   <div className="mb-8">
//                     <label className="mb-4 block text-sm font-semibold text-foreground">
//                       What services are you interested in?
//                     </label>

//                     <div className="flex flex-wrap gap-2.5">
//                       {SERVICES.map((service) => {
//                         const isSelected = formData.services.includes(service);

//                         return (
//                           <button
//                             key={service}
//                             type="button"
//                             aria-pressed={isSelected}
//                             onClick={() => toggleService(service)}
//                             className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all ${
//                               isSelected
//                                 ? 'border-primary bg-primary/10 text-primary'
//                                 : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-primary'
//                             }`}
//                           >
//                             {isSelected && <IconCheck size={15} stroke={2.5} />}
//                             {service}
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* MESSAGE */}
//                   <div>
//                     <label
//                       htmlFor="message"
//                       className="mb-3 block text-sm font-semibold text-foreground"
//                     >
//                       Tell us more about your project
//                     </label>

//                     <textarea
//                       id="message"
//                       rows={5}
//                       value={formData.message}
//                       onChange={handleChange}
//                       placeholder="Share your requirements, goals, timeline or any other details..."
//                       className="w-full resize-none rounded-xl border border-border bg-background px-4 py-4 text-sm leading-relaxed text-foreground transition-all outline-none placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/10"
//                     />
//                   </div>
//                 </div>

//                 {/* SUBMISSION STATUS */}
//                 {submitStatus === 'success' && (
//                   <div className="flex items-start gap-3 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-700 dark:text-green-400">
//                     <IconCheck size={21} className="shrink-0" />
//                     <div>
//                       <p className="font-semibold">Thank you for reaching out!</p>
//                       <p className="mt-1">
//                         Your request has been received. Our team will be in touch shortly.
//                       </p>
//                     </div>
//                   </div>
//                 )}

//                 {submitStatus === 'error' && (
//                   <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-sm text-destructive">
//                     Something went wrong while sending your request. Please try again.
//                   </div>
//                 )}

//                 {/* SUBMIT */}
//                 <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-border bg-muted/60 p-5 sm:flex-row sm:p-6">
//                   <button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
//                   >
//                     {isSubmitting ? (
//                       'Sending...'
//                     ) : (
//                       <>
//                         Submit Request
//                         <IconSend size={17} className="ml-2" />
//                       </>
//                     )}
//                   </button>

//                   <p className="max-w-xs text-center text-xs leading-relaxed text-muted-foreground sm:text-right">
//                     By submitting this form, you agree to our privacy policy and consent to being
//                     contacted about your enquiry.
//                   </p>
//                 </div>
//               </form>
//             </div>
//           )}

//           {activeTab === 'schedule' && (
//             <div className="p-5 sm:p-8 lg:p-10">
//               <div className="mb-9">
//                 <span className="section-eyebrow">Book a conversation</span>

//                 <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
//                   Let&apos;s find a time to connect.
//                 </h2>

//                 <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
//                   Choose a convenient time and we&apos;ll discuss how we can help your business.
//                 </p>
//               </div>

//               <ScheduleMeeting />
//             </div>
//           )}
//         </div>
//       </section>
//     </main>
//   );
// }
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  IconCalendar,
  IconCheck,
  IconClock,
  IconMail,
  IconMapPin,
  IconPhone,
  IconSend,
} from '@tabler/icons-react';

import ScheduleMeetingModal from './ScheduleMeetingModal';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  jobTitle: '',
  services: [],
  message: '',
};

const SERVICES = [
  'Web Development',
  'UI/UX Design',
  'Digital Marketing',
  'Brand Strategy',
  'E-commerce',
  'Cloud Solutions',
];

export default function Contact() {
  const searchParams = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Automatically open modal if URL has ?type=schedule
  useEffect(() => {
    if (searchParams.get('type') === 'schedule') {
      setIsModalOpen(true);
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: '' }));
  };

  const toggleService = (service) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service],
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'Required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Required';
    if (!formData.email.trim()) {
      newErrors.email = 'Required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = 'Invalid email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Required';
    if (!formData.company.trim()) newErrors.company = 'Required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    if (!validateForm()) return;

    setIsSubmitting(true);
    const { email, ...restOfData } = formData;

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '');
      if (!baseUrl) throw new Error('API base URL is not configured.');

      const response = await fetch(`${baseUrl}/contacts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.NEXT_PUBLIC_FRONTEND_API_TOKEN && {
            'x-api-token': process.env.NEXT_PUBLIC_FRONTEND_API_TOKEN,
          }),
        },
        body: JSON.stringify({ email, data: restOfData }),
      });

      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      setSubmitStatus('success');
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (error) {
      console.error('Contact form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15 ${
      errors[field] ? 'border-destructive' : 'border-border'
    }`;

  return (
    <main className="content-container py-8 sm:py-12">
      <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* LEFT SIDEBAR: Compact Info + Schedule Meeting CTA */}
        <aside className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-5">
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-6">
            <div>
              <span className="section-eyebrow">Contact Us</span>
              <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Let&apos;s build something great.
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Have a project in mind? Send a quick message or book a 1-on-1 discovery call
                directly on our calendar.
              </p>
            </div>

            {/* PROMINENT SCHEDULE MEETING CARD */}
            <div className="rounded-xl border border-primary/20 bg-accent/40 p-4 dark:bg-accent/60">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Prefer a live conversation?
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Pick a time slot that works for you with our solutions team.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-xs transition-all hover:bg-primary/90 active:scale-[0.99]"
              >
                <IconCalendar size={18} stroke={2} />
                Schedule a Meeting
              </button>
            </div>

            {/* COMPACT CONTACT DETAILS */}
            <div className="space-y-3.5 border-t border-border pt-5 text-sm">
              <div className="flex items-start gap-3">
                <IconMapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Headquarters</p>
                  <p className="text-xs text-muted-foreground">
                    123 Business Avenue, Pune, Maharashtra 411001, India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <IconMail size={18} className="shrink-0 text-primary" />
                <a
                  href="mailto:hello@example.com"
                  className="font-medium text-foreground transition-colors hover:text-primary"
                >
                  hello@example.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <IconPhone size={18} className="shrink-0 text-primary" />
                <a
                  href="tel:+910000000000"
                  className="font-medium text-foreground transition-colors hover:text-primary"
                >
                  +91 00000 00000
                </a>
              </div>

              <div className="flex items-center gap-3 pt-1 text-xs text-muted-foreground">
                <IconClock size={16} className="shrink-0 text-primary" />
                <span>Average response time: under 1 business day</span>
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT COLUMN: Compact Contact Form */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7 lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Row 1: First & Last Name */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-1 block text-xs font-medium text-foreground"
                >
                  First Name <span className="text-primary">*</span>
                </label>
                <input
                  id="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className={inputClass('firstName')}
                />
                {errors.firstName && (
                  <p className="mt-1 text-[11px] text-destructive">{errors.firstName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="mb-1 block text-xs font-medium text-foreground"
                >
                  Last Name <span className="text-primary">*</span>
                </label>
                <input
                  id="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className={inputClass('lastName')}
                />
                {errors.lastName && (
                  <p className="mt-1 text-[11px] text-destructive">{errors.lastName}</p>
                )}
              </div>
            </div>

            {/* Row 2: Email & Phone */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="mb-1 block text-xs font-medium text-foreground">
                  Business Email <span className="text-primary">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@company.com"
                  className={inputClass('email')}
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] text-destructive">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="mb-1 block text-xs font-medium text-foreground">
                  Phone Number <span className="text-primary">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 00000 00000"
                  className={inputClass('phone')}
                />
                {errors.phone && (
                  <p className="mt-1 text-[11px] text-destructive">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Row 3: Company & Job Title */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="company" className="mb-1 block text-xs font-medium text-foreground">
                  Company Name <span className="text-primary">*</span>
                </label>
                <input
                  id="company"
                  type="text"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Acme Inc."
                  className={inputClass('company')}
                />
                {errors.company && (
                  <p className="mt-1 text-[11px] text-destructive">{errors.company}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="jobTitle"
                  className="mb-1 block text-xs font-medium text-foreground"
                >
                  Job Title
                </label>
                <input
                  id="jobTitle"
                  type="text"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  placeholder="Product Manager"
                  className={inputClass('jobTitle')}
                />
              </div>
            </div>

            {/* Services Pills (Compact) */}
            <div>
              <span className="mb-2 block text-xs font-medium text-foreground">
                Services Interested In
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SERVICES.map((service) => {
                  const isSelected = formData.services.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleService(service)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        isSelected
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-muted/50 text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                      }`}
                    >
                      {isSelected && <IconCheck size={13} stroke={2.5} />}
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Message Box */}
            <div>
              <label htmlFor="message" className="mb-1 block text-xs font-medium text-foreground">
                Project Brief
              </label>
              <textarea
                id="message"
                rows={2}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us briefly about your goals or timeline..."
                className="w-full resize-none rounded-xl border border-border bg-background px-3.5 py-2 text-sm text-foreground transition-all outline-none placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>

            {/* Status Feedback */}
            {submitStatus === 'success' && (
              <div className="flex items-center gap-2 rounded-xl border border-chart-1/30 bg-chart-1/10 px-3.5 py-2.5 text-xs font-medium text-foreground">
                <IconCheck size={16} className="text-chart-1" />
                Message sent! We&apos;ll reach out shortly.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive">
                Something went wrong. Please try again or email us directly.
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground shadow-xs transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <IconSend size={16} />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* Calendly Modal */}
      <ScheduleMeetingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        prefill={{
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
        }}
      />
    </main>
  );
}
