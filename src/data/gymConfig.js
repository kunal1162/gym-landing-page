export const gymConfig = {
  basicInfo: {
    name: 'FitZone Gym',
    logo: {
      mark: 'FZ',
      text: 'FitZone Gym',
      alt: 'FitZone Gym logo placeholder',
    },
    whatsappNumber: '917733995359',
    supportEmail: 'support@fitzonegym.com',
    operatingHours: 'Mon-Sun: 5:30 AM - 10:30 PM',
    address: '42, Luxury Avenue, Downtown, Bengaluru, India',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=FitZone%20Gym%20Bengaluru&output=embed',
  },

  navigationLinks: [
    { label: 'Home', id: 'home' },
    { label: 'Features', id: 'features' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'FAQ', id: 'faq' },
    { label: 'Contact', id: 'contact' },
  ],

  hero: {
    title: 'Train harder. Recover smarter. Live stronger.',
    subtitle:
      'Premium strength training, recovery zones, and expert coaching designed for ambitious lifestyles.',
    primaryCtaText: 'Book Your Free Trial',
  },

  features: [
    {
      title: 'Elite Coaching',
      description:
        'Personalized training plans and one-on-one guidance from certified fitness experts.',
      icon: 'trainer',
    },
    {
      title: 'World-Class Equipment',
      description:
        'Access modern machines, free weights, and functional training zones built for performance.',
      icon: 'equipment',
    },
    {
      title: 'Cardio Performance',
      description:
        'High-end cardio suites and interval zones to elevate endurance and energy levels.',
      icon: 'cardio',
    },
    {
      title: 'Recovery Lounge',
      description:
        'Unwind in our sauna, steam room, and premium recovery spaces after every session.',
      icon: 'steam',
    },
  ],

  pricing: [
    {
      name: 'Monthly',
      price: '₹2,499',
      duration: '/month',
      features: ['Unlimited gym access', '2 group classes per week', 'Locker & shower access'],
      isPopular: false,
    },
    {
      name: 'Quarterly',
      price: '₹6,499',
      duration: '/quarter',
      features: [
        'Everything in Monthly',
        'Priority class booking',
        '1 complimentary recovery session',
      ],
      isPopular: true,
    },
    {
      name: 'Yearly',
      price: '₹22,999',
      duration: '/year',
      features: [
        'Everything in Quarterly',
        'Free personal training assessment',
        'Exclusive member events',
      ],
      isPopular: false,
    },
  ],

  testimonials: [
    {
      name: 'Ananya R.',
      transformationNote: 'Lost 12kg and gained confidence in just 4 months.',
      rating: 5,
    },
    {
      name: 'Vikram S.',
      transformationNote: 'Built strength and endurance with a structured training plan.',
      rating: 5,
    },
    {
      name: 'Neha P.',
      transformationNote: 'Improved posture, energy, and consistency with expert coaching.',
      rating: 5,
    },
  ],

  faqs: [
    {
      question: 'Do you offer personal training sessions?',
      answer:
        'Yes. We provide one-on-one coaching, small-group training, and nutrition guidance tailored to your goals.',
    },
    {
      question: 'What are your batch timings?',
      answer:
        'We run multiple classes throughout the day, including early morning, lunch-hour, evening, and weekend sessions.',
    },
    {
      question: 'Can I try the gym before signing up?',
      answer:
        'Absolutely. We offer complimentary trial passes so you can experience the facilities and training environment first hand.',
    },
    {
      question: 'Is the gym suitable for beginners?',
      answer:
        'Yes. Our trainers help beginners build confidence with safe, progressive routines and personalized support.',
    },
  ],
};

export default gymConfig;
