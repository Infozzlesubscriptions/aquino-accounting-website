import type { PageKey } from './site'

export type ServicePageContent = {
  label: string
  headline: string
  introduction: string
  image?: string
  imageAlt?: string
  sectionTitle?: string
  services: { title: string; body: string }[]
  bundle?: { title: string; body: string }
  who: string
  how: string
  quotes?: { text: string; name: string }[]
  spanish?: boolean
}

export const SERVICE_PAGES: Partial<Record<PageKey, ServicePageContent>> = {
  tax: {
    label: 'Tax Preparation',
    headline: 'Taxes done right, by a team that knows your books.',
    introduction: 'We prepare tax returns for individuals, small businesses, and nonprofits all throughout the US. Because we are an accounting firm, not a seasonal tax shop, your return is built on books we understand, with someone in your corner all year, not just in April.',
    image: '/images/service-tax.jpg',
    imageAlt: 'Tax forms and a pen on a desk',
    services: [
      { title: 'Individual returns (Form 1040).', body: 'W-2 earners, families, investors, and retirees. Credits and deductions checked carefully, including education, child and dependent care, and retirement savings.' },
      { title: 'Self-employed and Schedule C.', body: 'Sole proprietors, freelancers, gig drivers, and contractors. We make sure your income and expenses are complete, your deductions hold up, and your estimated taxes are planned so April holds no surprises.' },
      { title: 'Business returns.', body: 'S corporations (Form 1120S), partnerships (Form 1065), and C corporations (Form 1120), with owner K-1s prepared and coordinated with the owners’ personal returns, so nothing falls between the two.' },
      { title: 'Nonprofit returns.', body: 'The Form 990 series is covered on our Nonprofit Accounting page. If your organization needs the filing only, we do that too.' },
      { title: 'Prior years and amendments.', body: 'Behind on filings, or a return that was done wrong? We prepare prior-year returns and amendments and get you current.' },
      { title: 'IRS notices and representation.', body: 'Luz is an IRS-licensed Enrolled Agent, which means she can represent you before the IRS: notices answered, audits handled, payment plans negotiated. You do not face the IRS alone.' },
      { title: 'Estimated taxes and year-end planning.', body: 'Quarterly estimates set at the right amount, and planning moves made while they still count, before December 31.' },
      { title: 'ITIN guidance.', body: 'Help with ITIN applications and renewals, in English and Spanish.' },
    ],
    bundle: {
      title: 'Bundle it, or start with one piece.',
      body: 'Tax preparation stands on its own, and it gets easier when we keep your books all year. Clients who bundle bookkeeping and tax walk into filing season with nothing to gather and nothing to fear.',
    },
    who: 'Individuals and business owners who have outgrown a storefront preparer or do-it-yourself software, and want a licensed professional who knows their full picture and answers the phone in July too.',
    how: 'Book a tax consultation. We look at last year’s return, your current situation, and what is coming, then outline a clear plan before we start.',
    quotes: [
      { text: 'Helping me with a complex tax situation with professionalism and attention to detail.', name: 'Fabian Thompson' },
      { text: 'Went above and beyond in preparing my taxes... responds to your concerns almost immediately.', name: 'Selina Harris' },
    ],
  },
  bookkeeping: {
    label: 'Bookkeeping',
    headline: 'Clean books every month, without the scramble.',
    introduction: 'We keep the books for small businesses and nonprofits all throughout the US, monthly or quarterly, so your numbers are always current and you always know where you stand. No shoeboxes, no year-end panic, no guessing.',
    image: '/images/andrew-desk-edited.webp',
    imageAlt: 'Andrew at his desk working on client books',
    services: [
      { title: 'Monthly or quarterly bookkeeping.', body: 'Every transaction recorded and categorized as it happens, on the rhythm that fits your business. Your books stay current all year, not just at tax time.' },
      { title: 'Bank reconciliations.', body: 'Every account tied out to its statement, every period, so your balances are never a guess.' },
      { title: 'Accounts receivable.', body: 'Invoices sent, payments tracked, and slow payers followed up until the money lands.' },
      { title: 'Accounts payable.', body: 'Bills tracked and paid on time, with approvals documented, so nothing slips through and nothing gets paid twice.' },
      { title: '1099 vendor management.', body: 'W-9s collected from your contractors during the year, payments tracked as you go, and 1099s filed in January without the chase.' },
      { title: 'Budget versus actuals.', body: 'A simple monthly view of what you planned against what actually happened, so surprises show up early, while you can still act on them.' },
      { title: 'Cash forecasting.', body: 'A forward look at what is coming in and going out, so a tight month never catches you off guard.' },
    ],
    bundle: {
      title: 'Bundle it, or start with one piece.',
      body: 'Bookkeeping stands on its own, and it pairs naturally with tax preparation, payroll, and advisory. Plenty of clients start with bookkeeping alone and add the rest as they grow.',
    },
    who: 'Small businesses and nonprofits that have outgrown do-it-yourself bookkeeping, a spreadsheet, or a part-time helper, and want a finance partner who keeps the numbers clean without adding a full-time hire.',
    how: 'Book a discovery call. We look at where your books stand and what you actually need, then build a custom plan around your business before we start.',
    quotes: [
      { text: 'Excelling in all areas of bookkeeping, especially financial planning and budgeting.', name: 'Denise Manganello' },
      { text: 'Stepped in, ramped up very quickly, and managed the accounting processes for the businesses with no interruptions.', name: 'John Habbouch' },
    ],
  },
  advisory: {
    label: 'Advisory & Fractional CFO',
    headline: 'A finance partner in the room where decisions get made.',
    introduction: 'Bookkeeping tells you what already happened. Advisory helps you decide what happens next. Our Finance Partner package brings fractional CFO level thinking to small businesses and nonprofits, including multi-entity owners, at a scale that fits a boutique firm relationship.',
    image: '/images/construction-imagery.jpg',
    imageAlt: 'Construction professionals reviewing plans at a worksite',
    services: [
      { title: 'The Finance Partner package.', body: 'Our highest level of support: ongoing financial leadership for owners and boards who make real decisions with their numbers. Multi-entity businesses welcome, with one clear view across everything you run.' },
      { title: 'Cash flow projections.', body: 'Rolling projections that show what is coming before it arrives, so you can hire, spend, and save with confidence instead of hope.' },
      { title: 'Budgeting and FP&A.', body: 'A real annual budget, forecasts that get updated as the year moves, and plain-language analysis of what the numbers are telling you.' },
      { title: 'Monthly strategy reviews.', body: 'A standing monthly conversation about your results, your pipeline, and your next moves. Pricing, hiring, growth, and debt decisions get a second set of expert eyes before you commit.' },
      { title: 'Board and lender readiness.', body: 'For nonprofits and growing businesses: clean, credible financials and reporting packages that funders, boards, and banks take seriously.' },
      { title: 'Where it starts.', body: 'Advisory builds on clean books. If we already keep your books, we start from solid ground. If we do not, a financial review and cleanup is usually the first step, and we will tell you honestly if it is.' },
    ],
    who: 'Owners and executive directors who have outgrown basic bookkeeping and want a trusted financial partner to think with, without hiring a full-time CFO.',
    how: 'Book a discovery call. We look at where your books stand and what you actually need, then build a custom plan around your business before we start.',
    quotes: [
      { text: 'More information in 30 minutes than I was taught in all my years of grade school.', name: 'Eddie Garcia' },
      { text: 'Very detailed, organized, and personable... always willing to lend a helping hand.', name: 'Amber Boo' },
    ],
  },
  automation: {
    label: 'Accounting Automation',
    headline: 'Automation Architects for your back office.',
    introduction: 'We are accountants who build systems. Instead of chasing documents by hand and reviewing every record line by line, we design the systems that collect the documents and flag the exceptions, so your team spends its time on judgment, not data entry. Practical automation, with human accountability. Outcomes, not AI hype.',
    image: '/images/andrew-desk-edited.webp',
    imageAlt: 'Andrew at his desk, where the automation work gets built',
    services: [
      { title: 'Document collection systems.', body: 'Intake that gathers statements, receipts, and client documents automatically, with reminders that follow up on their own, so nothing depends on one person’s memory.' },
      { title: 'Exception flagging.', body: 'Systems that review the routine records and surface only what looks off, so a person looks at the ten items that matter instead of the thousand that do not.' },
      { title: 'Automated intake and follow-ups.', body: 'New client onboarding, lead capture, and follow-up messages that run on time, every time, even when you are on a job site or in a meeting.' },
      { title: 'Custom AI assistants.', body: 'Assistants trained on your business that answer routine questions, draft routine replies, and pull information together for your team, with a person checking the work.' },
      { title: 'Marketing automation.', body: 'Campaigns, follow-ups, and review requests that go out on schedule and get tracked. We test every system on our own firm first, then build the proven version for yours.' },
      { title: 'Automated estimating.', body: 'Quote requests gathered and drafted into estimates your team reviews and sends, instead of starting from a blank page at the end of a long day.' },
      { title: 'Missed-call and lead capture.', body: 'When you are on a job site and cannot pick up, the system captures the caller’s details and follows up by text, so a ringing phone stops meaning lost work.' },
      { title: 'Workflow design and build.', body: 'We map how work actually moves through your business, then build the automation around it. Andrew, our Automation Solutions Lead, leads every build.' },
      { title: 'Human accountability, always.', body: 'Automation runs on our secure systems. A person reviews the output, and no system we build authorizes a payment or files anything on your behalf. Your information is never entered into public AI services.' },
      { title: 'Start with one workflow.', body: 'Most clients begin with a single painful process, like document collection or missed-call follow-up, prove it works, and expand from there.' },
    ],
    who: 'Established small businesses, nonprofits, accounting firms, and hands-on owners like contractors and trades, who are losing hours to manual follow-up, paperwork, and work that a system should be doing.',
    how: 'Book a discovery call. We look at the process that costs you the most time, tell you plainly whether automation will pay off, and map the first build before you commit to anything.',
    quotes: [
      { text: 'We appreciate the attention to detail and system setup.', name: 'Joslyn & Brittney Rae' },
    ],
  },
  payroll: {
    label: 'Payroll & Sales Tax',
    headline: 'Payroll and sales tax, quietly handled.',
    introduction: 'If we already keep your books, we can take payroll and sales tax off your plate too. Nothing flashy here, just two chores done correctly and on time, by the team that already knows your numbers.',
    image: '/images/service-payroll.jpg',
    imageAlt: 'Bright workspace with a meeting table and chairs',
    services: [
      { title: 'Payroll through our provider partners.', body: 'Your team is paid through established payroll providers, including Paychex, Gusto, ADP, and QuickBooks Payroll, with setup and ongoing coordination handled by us.' },
      { title: 'Payroll filings handled.', body: 'Quarterly and annual payroll tax filings, W-2s, and 1099s prepared and filed on schedule.' },
      { title: 'Sales tax filing.', body: 'Returns filed on time in the states where you sell, with Avalara available for businesses selling across many states.' },
    ],
    who: 'Bookkeeping and tax clients who would rather not log into one more system. Payroll and sales tax are add-on services for existing clients, sized to what you actually need.',
    how: 'Just mention it on your discovery call, or ask us if you are already a client. We will tell you plainly whether it makes sense to fold it in.',
    quotes: [
      { text: 'Quick responses and attention to detail is standard.', name: 'Lindsey Cali' },
      { text: 'Prompt personalized service... they take the stress out of running a small business by doing all the heavy lifting.', name: 'Peter White' },
    ],
  },
  spanish: {
    label: 'Servicios en español',
    headline: 'Su socio financiero, en su idioma.',
    introduction: 'Hablamos español. Aquino Accounting & Advising atiende a individuos, pequeños negocios y organizaciones sin fines de lucro en todo Estados Unidos, con el mismo cuidado y la misma claridad en español. Todos nuestros servicios están disponibles para clientes hispanohablantes, de principio a fin.',
    image: '/images/luz-aquino-darezzi.png',
    imageAlt: 'Luz Aquino-Darezzi junto a su computadora',
    sectionTitle: 'Nuestros servicios',
    services: [
      { title: 'Contabilidad mensual.', body: 'Sus libros al día, cada mes: ingresos, gastos, conciliaciones bancarias y reportes claros que su junta directiva o su banco pueden leer sin dificultad.' },
      { title: 'Preparación de impuestos.', body: 'Declaraciones individuales, de negocios (incluyendo corporaciones S y sociedades) y de organizaciones sin fines de lucro, incluyendo el Formulario 990. También preparamos años anteriores y enmiendas.' },
      { title: 'Representación ante el IRS.', body: 'Luz Aquino-Darezzi es Enrolled Agent autorizada por el IRS, lo que significa que puede representarlo ante el IRS: responder avisos, atender auditorías y negociar planes de pago. Usted no enfrenta al IRS solo.' },
      { title: 'Nómina e impuestos sobre las ventas.', body: 'Nómina procesada a través de nuestros proveedores asociados, con las declaraciones correspondientes, y presentación de impuestos sobre las ventas a tiempo.' },
      { title: 'Asesoría financiera.', body: 'Proyecciones de flujo de efectivo, presupuestos y revisiones mensuales de estrategia para dueños de negocios y directores que quieren decidir con sus números claros.' },
      { title: 'Automatización.', body: 'Sistemas que recogen documentos, detectan excepciones y automatizan el seguimiento, para que su equipo dedique su tiempo a lo importante. Siempre con supervisión humana.' },
    ],
    bundle: {
      title: 'Empiece con lo que necesite.',
      body: 'Cada servicio puede contratarse por separado o combinarse en un solo paquete. Muchas organizaciones empiezan con una sola necesidad y añaden el resto a medida que crecen.',
    },
    who: 'Individuos, dueños de pequeños negocios y organizaciones sin fines de lucro que prefieren hablar de sus finanzas en español, con un equipo que los entiende.',
    how: 'Reserve una llamada de descubrimiento. Revisamos su situación, sus fechas límite y lo que necesita, y le presentamos un plan a su medida antes de empezar.',
    quotes: [
      { text: 'Muy buen manejo de las finanzas. Me ayudo bastante, super profesional y muy buen servicio al cliente.', name: 'Julio Martinez' },
    ],
    spanish: true,
  },
}
