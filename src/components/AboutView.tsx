import React from 'react';
import { FileText } from 'lucide-react';

const TEAM_MEMBERS = [
  { name: 'Ms. Preksha R', usn: '1ST25IS015' },
  { name: 'Ms. Siri RK', usn: '1ST25IS030' },
  { name: 'Mr. Arfain Shareef', usn: '1ST25IS004' },
  { name: 'Mr. Ramabhadra Hosalli', usn: '1ST25IS021' },
];

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Requirement Analysis',
    detail:
      'Identify pesticide misuse issues faced by farmers—overuse, wrong dosage, unsafe handling, and low awareness of organic alternatives.',
  },
  {
    step: '02',
    title: 'System Design',
    detail:
      'Structure pages covering Home, Login/Registration, Crop & Pest Selection, Pesticide Advisory, Organic Farming Awareness, Admin Dashboard, and About.',
  },
  {
    step: '03',
    title: 'Frontend Design',
    detail:
      'Create a responsive, clear, accessible interface with readable typography, structured menus, drop-downs, and simple language for easy field use.',
  },
  {
    step: '04',
    title: 'Data Collection & Storage',
    detail:
      'Compile crop, pest, disease, dosage, safety, and organic alternative guidance from ICAR, agricultural universities, and Krishi Vigyan Kendras.',
  },
  {
    step: '05',
    title: 'Pesticide Advisory Module',
    detail:
      'Enable crop and pest selection returning treatment, exact dosage, application precautions, overuse warnings, and pre-harvest waiting period.',
  },
  {
    step: '06',
    title: 'Organic Farming Awareness Module',
    detail:
      'Provide recipes and guidance for neem sprays, bio-pesticides, composting, vermicompost, crop rotation, and Integrated Pest Management.',
  },
  {
    step: '07',
    title: 'Testing',
    detail:
      'Verify advisory lookups, dosage calculations, registration/login, query handling, and admin CRUD operations across crops and screen sizes.',
  },
  {
    step: '08',
    title: 'Implementation',
    detail:
      'Deliver a reliable web-based application that encourages informed decisions, safe handling, and gradual adoption of organic farming.',
  },
];

export function AboutView() {
  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-10 py-10 lg:py-12 space-y-12">
      <header className="border-b border-border pb-8">
        <p className="text-xs font-medium text-ink-muted">
          Community Project Synopsis (25EC38) · 2026–2027
        </p>
        <h1 className="text-3xl sm:text-4xl font-medium text-ink mt-2">
          Pesticide Usage Advisory and Organic Farming Awareness System
        </h1>
        <p className="text-base text-ink-secondary leading-relaxed mt-4 max-w-2xl">
          Bachelor of Engineering in Information Science &amp; Engineering, Sambhram Institute of
          Technology (Affiliated to Visvesvaraya Technological University, Belagavi-590018),
          M.S. Palya, Via Jalahalli East, Bengaluru, Karnataka-560097.
        </p>
        <a
          href="/assets/aistudio/Community_Project_Pesticide_Advisory_Synopsis_3b21d65c.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-6 px-4 py-2.5 rounded-lg border border-border-strong bg-surface text-sm font-medium text-ink hover:bg-surface-muted transition-colors"
        >
          <FileText className="w-4 h-4 text-forest" />
          View Original Synopsis PDF
        </a>
      </header>

      {/* Abstract & Motivation */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h2 className="text-2xl font-medium text-ink">Problem Statement &amp; Abstract</h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Agriculture is the backbone of the Indian economy, yet many farmers overuse or
            misuse chemical pesticides due to limited awareness, unclear dosage guidance, and
            poor access to organic alternatives. This leads to pesticide residues in food, soil
            and water pollution, pest resistance, harm to beneficial insects, and health risks
            for farmers and consumers.
          </p>
          <p className="text-sm text-ink-secondary leading-relaxed">
            KrishiSathi pairs responsible crop-wise chemical recommendations with accessible
            organic and bio-based substitutes in one simple platform so farmers can gradually
            shift toward safer, more sustainable farming.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-medium text-ink">Core Objectives</h2>
          <ol className="space-y-2.5 text-sm text-ink-secondary leading-relaxed">
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-forest mt-0.5 tabular-nums">01.</span>
              <span>Provide farmers with an easy platform to get crop-wise pesticide usage advice.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-forest mt-0.5 tabular-nums">02.</span>
              <span>Promote safe handling, correct dosage, and proper timing of application.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-forest mt-0.5 tabular-nums">03.</span>
              <span>Create awareness about organic farming methods and bio-based alternatives.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-forest mt-0.5 tabular-nums">04.</span>
              <span>Reduce chemical pesticide misuse and protect health, soil, and the environment.</span>
            </li>
          </ol>
        </div>
      </section>

      {/* Methodology */}
      <section className="space-y-6">
        <h2 className="text-2xl font-medium text-ink">Methodology &amp; Planning of Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {METHODOLOGY_STEPS.map((item) => (
            <div key={item.step} className="bg-surface border border-border rounded-xl p-5">
              <p className="font-mono text-xs text-ink-muted tabular-nums">{item.step}.</p>
              <h3 className="text-lg font-medium text-ink mt-1">{item.title}</h3>
              <p className="text-sm text-ink-secondary leading-relaxed mt-1.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team & Guidance */}
      <section className="bg-surface border border-border rounded-xl p-7 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <h2 className="text-2xl font-medium text-ink">Project Team</h2>
            <p className="text-sm text-ink-secondary mt-1">
              Department of Information Science &amp; Engineering
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs text-ink-muted">Under the Guidance of</p>
            <p className="text-sm font-semibold text-ink">Prof. Padmavathi H G</p>
            <p className="text-xs text-ink-muted">Asst. Professor, Dept. of ISE</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.usn} className="bg-canvas border border-border rounded-lg p-4">
              <p className="text-sm font-semibold text-ink">{member.name}</p>
              <p className="font-mono text-xs text-ink-muted mt-1 tabular-nums">{member.usn}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
