export interface Faq {
  question: string
  answer: string
}

export interface FaqCategory {
  title: string
  faqs: Faq[]
}

export const homeFaqs: Faq[] = [
  {
    question: 'I have no idea what career I want to choose. Can someone actually help me figure it out?',
    answer:
      'Yes. You do not need to come to us with everything figured out. We first understand what is confusing you, where you are right now and what you are looking for. The assessment helps us understand your personality, interests, motivators, learning style, skills and abilities. We then discuss what these findings mean for you and what career directions you can explore.',
  },
  {
    question: "I have too many career options in my mind and can't decide. What should I do?",
    answer:
      'You do not need another long list of careers. We help you understand which of the options you are considering actually suit you and why. This makes it easier to narrow things down and take a decision with more confidence.',
  },
  {
    question: "I already know what career I want, but I'm not sure if I am making the right decision. Can counselling help?",
    answer:
      'Yes. You can come to us even when you already have a career in mind. We can help you understand whether the choice fits your interests, personality and abilities, and also look at whether there are other options worth considering.',
  },
  {
    question: "What if I don't even know what I am good at?",
    answer:
      'That is something we can work on. The assessment looks at your skills, abilities, interests and personality, which can help bring out strengths and areas that you may not have noticed about yourself.',
  },
  {
    question: "I know what I like, but I don't know if I can make a career out of it. Can you help?",
    answer:
      'Yes. Liking something is one part of the decision. We also look at your abilities, personality, interests and other factors to understand whether that direction could be a good fit for you.',
  },
  {
    question: 'What if I feel like I have chosen the wrong course or career?',
    answer:
      'We first try to understand what is making you feel that way. From there, we can look at your current situation, your profile and the options available to you before deciding whether you should continue, change direction or explore something else.',
  },
  {
    question: 'Can career counselling help me discover careers I have never thought about?',
    answer:
      'Yes. You may be aware of only a few common career options. The assessment and counselling can help you explore other career paths that connect with your interests, personality and abilities.',
  },
  {
    question: 'Will career counselling actually help me understand myself better?',
    answer:
      'That is an important part of the process. The assessment looks at different aspects of you, and during counselling we discuss what those findings mean. Many students come to us looking for career clarity and end up understanding their strengths, interests and areas they need to work on much better.',
  },
]

export const whoWeAreFaqs: Faq[] = [
  {
    question: 'What exactly happens during a career counselling session?',
    answer:
      'We first understand where you are and what you are struggling with. The assessment then gives us a better picture of your personality, interests, motivators, learning style, skills and abilities. We discuss the findings with you and use them to explore suitable career directions and what you can do next.',
  },
  {
    question: 'What exactly will I get after taking counselling from Best Career Counselling?',
    answer:
      'The aim is not just to give you a report. You should leave with a better understanding of yourself, more clarity about your career options and a clearer idea of what you should do next.',
  },
  {
    question: 'Will I get one fixed career recommendation or will I have different options?',
    answer:
      'It depends on your profile. The assessment can point towards different career paths with different levels of suitability. We discuss these options with you rather than expecting one career to be right for everyone.',
  },
  {
    question: 'Can parents be part of the counselling process?',
    answer:
      "Yes. Parents can be involved in the process, especially when the career decision is being discussed as a family. We make sure the student's interests, abilities and aspirations are also properly understood.",
  },
  {
    question: 'Can I take counselling even if I have already shortlisted my career, course or colleges?',
    answer:
      'Yes. You do not have to start from zero. If you already have a career, course or college shortlist, we can help you review your thinking, clear your doubts and make a more confident decision.',
  },
  {
    question: 'Do you guarantee admission or guarantee that I will be successful in a particular career?',
    answer:
      'No. We do not believe in making promises about something that depends on many factors. What we can do is help you understand your options, make an informed decision and support you through the relevant counselling or admission process.',
  },
]

export const whatWeDoFaqCategories: FaqCategory[] = [
  {
    title: 'Career Assessment',
    faqs: [
      {
        question: 'Is career counselling just about taking a test and getting a report?',
        answer:
          'No. The assessment is one part of the process. It gives us information about the student, but the counselling is where we discuss what those findings actually mean and how they relate to possible career choices.',
      },
      {
        question: 'What exactly does your career assessment look at?',
        answer:
          'The assessment looks at areas such as career personality, career interests, career motivators and values, learning style, and skills and abilities. These findings are then used to understand possible career directions.',
      },
      {
        question: "What if my career assessment result doesn't match the career I want?",
        answer:
          'We would not simply tell you to follow the report or ignore it. We would discuss the difference with you and look at the bigger picture before you make a decision.',
      },
      {
        question: 'Can a career test really tell me which career is right for me?',
        answer:
          'A test cannot decide your future for you. It can give you useful information about yourself. We use those insights along with counselling to help you understand which career options may suit you.',
      },
      {
        question: 'Will someone actually explain my career assessment report to me?',
        answer:
          'Yes. We do not want you to receive a report and then sit wondering what it all means. The findings are discussed with you so that you can understand them and see how they relate to your career choices.',
      },
      {
        question: 'What if the assessment shows that I need to improve in some areas?',
        answer:
          'That is useful information, not something to worry about. Knowing where you need to improve gives you a chance to work on it. The process can help you become more aware of your strengths as well as areas that need attention.',
      },
      {
        question: 'Can counselling help with things other than choosing a career?',
        answer:
          "Sometimes the things affecting a student's career decision are not only about career. During counselling, areas such as habits, time management, study approach and self development may also come up when they are relevant to the student.",
      },
      {
        question: 'How do I know the counselling will actually be about me and not the same advice everyone gets?',
        answer:
          'The assessment gives us information about your individual profile, and the counselling is based on your situation and the questions you bring to us. We do not expect the same career answer to work for every student.',
      },
    ],
  },
  {
    title: 'After 10th',
    faqs: [
      {
        question: 'I am confused between Science, Commerce and Arts after 10th. How do I decide?',
        answer:
          'Start with understanding yourself rather than what everyone else is choosing. We look at your interests, abilities, personality and the career directions you may want to explore before helping you make the stream decision.',
      },
      {
        question: 'Should I choose my stream only based on my 10th marks?',
        answer:
          'No. Marks are important, but they are not the whole picture. Your interests, abilities and future career direction also need to be considered.',
      },
      {
        question: "What if I want Science but my marks aren't very high?",
        answer:
          'We would not make the decision just by looking at one percentage. We look at your overall profile and the career direction you are considering and then help you understand whether Science is a suitable option for you.',
      },
      {
        question: 'What career options do I have after Commerce or Arts that I may not know about?',
        answer:
          'There are many options beyond the usual careers students hear about. Counselling can help you explore different career paths and understand which ones may be suitable for you.',
      },
      {
        question: 'How do I know which subjects will actually suit me?',
        answer:
          'It depends on more than what you score well in. Your interests, abilities and the kind of career you want to work towards also matter.',
      },
    ],
  },
  {
    title: 'After 12th and Course Selection',
    faqs: [
      {
        question: "I have finished 12th and I am still confused about what to do next. Can you help?",
        answer:
          'Yes. Before jumping into a course or college, we can help you understand what direction suits you. Once that becomes clearer, we can look at courses and the options available to you.',
      },
      {
        question: "I know what career I want, but I don't know which course will take me there.",
        answer:
          'We can help you connect the two. We look at your career goal first and then work towards understanding the courses and academic paths that can take you in that direction.',
      },
      {
        question: 'I have two or three courses in mind. How do I know which one is better for me?',
        answer:
          'There may not be one course that is best for everyone. We look at which option fits your interests, abilities and career plans better.',
      },
      {
        question: "What if I don't get the course or college I wanted?",
        answer:
          'One admission result does not decide your entire career. We can help you look at the other options available and understand which ones still make sense for your goals.',
      },
      {
        question: 'Can you help me understand which entrance exams I should take?',
        answer:
          'Yes. Once your course and career direction are clear, we can help you understand the entrance exams and admission routes relevant to those choices.',
      },
    ],
  },
  {
    title: 'College and UG Admissions',
    faqs: [
      {
        question: "I know what I want to study, but I have no idea which college is right for me. Can you help?",
        answer:
          'Yes. We can help you shortlist and compare colleges based on your course, academic profile, budget, preferred location and career goals.',
      },
      {
        question: "I have already shortlisted a few colleges but I can't decide between them. Can you help?",
        answer:
          'Yes. You can come to us with your existing shortlist. We can help you look at the options in relation to what you actually want from your course and college.',
      },
      {
        question: 'How do I know if a college is actually worth the fees?',
        answer:
          'There is no single answer for every student. We look at the college in relation to your course, career plans, budget and what you expect from your education before helping you make the decision.',
      },
      {
        question: 'Do you help students find colleges outside Gujarat?',
        answer:
          'Yes. We work with students looking at colleges and universities across India, so you can explore options outside Gujarat as well.',
      },
      {
        question: "What if I don't qualify for my preferred entrance exam?",
        answer:
          'Do not assume that you have no options left. Depending on your course and profile, there may be other colleges or admission routes worth considering. We can help you understand those options.',
      },
      {
        question: 'Can you help me compare different admission offers?',
        answer:
          'Yes. If you have more than one option, we can help you compare them and think through the decision before you make your final choice.',
      },
    ],
  },
  {
    title: 'MBA and PGDM Admissions',
    faqs: [
      {
        question: "I have my MBA/PGDM entrance exam score but don't know which colleges I should apply to. Can you help?",
        answer:
          'Yes. We can look at your entrance score, academic background, budget, preferred location, career goals and specialisation interests and help you narrow down suitable options.',
      },
      {
        question: "My CAT/CMAT/XAT/MAT score isn't very good. Do I still have options?",
        answer:
          'You may still have options. Your entrance score is important, but your overall profile and what you are looking for also matter. We can help you understand what is realistically available to you.',
      },
      {
        question: 'Should I do an MBA or PGDM? Which one is better for me?',
        answer:
          'There is no single answer that works for everyone. We can help you understand the difference and then look at which option fits your career plans and the colleges available to you.',
      },
      {
        question: 'How do I choose the right MBA/PGDM college for me?',
        answer:
          'Do not choose only because a college has a big name or advertises a high package. We can help you look at your options based on your goals, budget, profile, location and what you want from the programme.',
      },
      {
        question: 'Can you help me shortlist MBA/PGDM colleges according to my budget?',
        answer: 'Yes. Your budget is one of the things we consider when helping you shortlist realistic MBA and PGDM options.',
      },
      {
        question: "I haven't taken CAT. Do I still have MBA/PGDM options?",
        answer: 'Yes, depending on your profile and the admission routes available. CAT is not the only possible route to an MBA or PGDM.',
      },
      {
        question: 'How should I compare MBA colleges? Fees, placements, ranking, location or ROI?',
        answer:
          'All of these can matter, but what matters most depends on you. We help you look at the different factors together instead of making your decision on one ranking or one placement number.',
      },
      {
        question: 'Can you help me choose the right MBA specialisation?',
        answer:
          'Yes. We can help you understand the different specialisations and see how they fit with your interests, strengths and career plans.',
      },
    ],
  },
  {
    title: 'Career Change',
    faqs: [
      {
        question: 'I am not happy with my current career. Is career counselling the right place to start?',
        answer:
          "Yes. You don't have to know what you want to do next before coming to us. We first understand what isn't working for you, what you want to change and what you are looking for from your career. From there, we help you explore possible directions.",
      },
      {
        question: 'I want to change my career, but I have no idea what I should move into. Can you help?',
        answer:
          'Yes. We look at your interests, personality, strengths, abilities, experience and what you want from your professional life. This helps us explore career options that could be a better fit for you.',
      },
      {
        question: 'I have been working in the same field for years. Is it too late to change my career?',
        answer:
          'It is not necessarily too late. Your experience and skills can often be useful in a new role or industry. We help you understand what options are realistic for you and where your existing experience can still add value.',
      },
      {
        question: 'I have a good job but still feel like I am in the wrong career. What should I do?',
        answer:
          'Having a good job does not always mean you are in the right career. Before making a major decision, we can help you understand what is missing, what you want from your work and whether you need a complete career change or simply a different role or work environment.',
      },
      {
        question: 'I am scared that I will make the wrong decision again. Can counselling help?',
        answer:
          "Yes. We won't simply tell you to switch to one particular career. We help you understand yourself and your options better so that your next decision is based on more than just frustration or guesswork.",
      },
      {
        question: 'I have skills and experience in my current field. Will they be useful if I change careers?',
        answer:
          'They may be. A career change does not always mean starting from zero. We look at your existing skills, experience and strengths to understand where they could be useful in a different career or industry.',
      },
      {
        question: "I want better growth and opportunities, but I don't know which career would be right for me.",
        answer:
          'We can help you explore that. We first understand what you mean by better growth and what you are looking for from your professional life, and then look at career directions that fit your profile and expectations.',
      },
      {
        question: 'I am thinking about doing an MBA because I want to change my career. Is an MBA the right option for me?',
        answer:
          "An MBA can be useful for some career changes, but it isn't automatically the right choice for everyone. We can first understand where you are and where you want to go, and then help you decide whether an MBA, another qualification or a different route makes more sense.",
      },
      {
        question: 'My family is not sure about my decision to change careers. Can counselling help?',
        answer:
          'Yes. A career change can be a big decision, especially when family, finances and responsibilities are involved. We can help you understand your options clearly so that you can have a more informed conversation with your family.',
      },
      {
        question: 'What will I actually get from career change counselling?',
        answer:
          "The aim is to help you understand why you want a change, what options may suit you, what you can build on from your existing experience and what direction you can explore next. The final decision remains yours, but you don't have to make it completely on your own.",
      },
    ],
  },
  {
    title: 'Career Counselling from 8th Standard Onwards',
    faqs: [
      {
        question: 'Is 8th standard too early, or is it actually the right time to start career counselling for my child?',
        answer:
          '8th standard is not too early. At this stage, the goal is not to decide one career, but to help your child understand themselves better, identify their strengths and areas to improve, and start exploring possible directions. Starting early gives them more time to prepare for the important decisions that come after 10th.',
      },
      {
        question: 'My child is only in 8th or 9th standard. What can career counselling actually help with at this stage?',
        answer:
          'At this stage, counselling helps your child understand their strengths, weaknesses, interests, personality, learning style and skills. It also helps them identify areas they need to work on and gradually develop clarity about their future direction before they have to make major education decisions.',
      },
      {
        question: 'Can career counselling help my child understand their strengths and interests before choosing a stream?',
        answer:
          "Yes. Our Comprehensive Career Assessment looks at different aspects of the student's profile, including their interests, personality, learning style, skills and abilities. This helps the student and parents understand what may suit them better before making the stream decision after 10th.",
      },
      {
        question: "My child has many interests but doesn't know what they could actually pursue as a career. Can you help?",
        answer:
          "Yes. We look beyond a student's current interests and understand how they connect with their personality, skills, abilities and other aspects of their profile. This helps identify areas worth exploring without forcing the student to decide on one career too early.",
      },
      {
        question: 'Should we wait until 10th standard before taking career counselling?',
        answer:
          "You don't have to wait. Starting in 8th or 9th gives your child more time to understand themselves, work on areas that need improvement and explore different possibilities. When the time comes, we can also guide them with stream selection after 10th and the education and admission decisions that follow.",
      },
      {
        question: 'Can counselling help my child with study habits, time management and areas they need to improve?',
        answer:
          "Yes. Counselling also looks at the student's current habits, learning style and areas of development. We help students understand what they need to work on and what changes they can start making at their current stage.",
      },
      {
        question: 'If we start counselling in 8th standard, will you continue guiding my child later?',
        answer:
          "Yes. Our guidance can continue throughout the student's education journey. We can help with stream selection after 10th, course and college decisions and admissions after 12th, and further education and PG admissions, supporting the student through the journey up to their Master's degree.",
      },
    ],
  },
]

export const bookingFaqs: Faq[] = [
  {
    question: "I don't live in Surat. Can I still take counselling from Best Career Counselling?",
    answer:
      'Absolutely. We regularly counsel students and professionals who live outside Surat and even abroad. If you cannot visit our office, the counselling can be done online through Zoom or Google Meet.',
  },
  {
    question: 'I want to understand whether counselling is right for me before I book it. Can I speak to someone first?',
    answer:
      'Of course. Most of the initial discussion happens over a call or an office meeting. You can tell us what you are confused about, what you are looking for and what kind of help you need. We can then guide you about the right service for your situation.',
  },
  {
    question: 'Once I decide to take counselling, what happens after I make the payment?',
    answer:
      'Once your counselling fee is paid, we schedule your counselling session and send you the Comprehensive Career Assessment link. You complete the assessment before your scheduled session, so that the counselling can focus on understanding your results, clearing your doubts and discussing your career direction.',
  },
  {
    question: 'How long does the counselling session take, and what happens after it?',
    answer:
      "The counselling session usually takes around 1.5 to 2 hours. We discuss your Comprehensive Career Assessment results, understand your concerns and work through your career options and direction. Our support does not simply end with the counselling session. We continue to guide you through your education and career journey, including course and admission decisions, up to your Master's degree where applicable.",
  },
  {
    question: 'How can I book an appointment with Best Career Counselling?',
    answer:
      'You can connect with us through WhatsApp, phone call or the appointment form on our website. If you are in Surat or nearby, you can also visit our office. We will first understand what you need and then help you take the next step.',
  },
]

export const admissionConsultingFaqs: Faq[] = [
  {
    question: 'How admission counselling services in Surat help me?',
    answer:
      'An admission counselling service can help you compare different colleges based on course options, eligibility requirements, academic results and career prospect. So, you can understand which college, course, and career option is best for you for your life ambitions.',
  },
  {
    question: 'Who is the best admission counsellor in Surat?',
    answer:
      'Best Career Counselling (Kishan & Meeta Patel) is the best admission counsellor in Surat. We provide personalised guidance to help students make better educational and career decisions based on their strength, skills, and life goals.',
  },
  {
    question: 'How can I find a reliable admission consultant in Surat?',
    answer:
      'Finding the right admission consultant in Surat requires the consultant to be aware of your academic past, career aspirations & education opportunities. It is wise to study their experience, consulting methods, service types & reviews of other students about them.',
  },
  {
    question: 'Can an admission counsellor help me choose the right course based on my interests?',
    answer:
      'Yes, admission counsellors can help students to learn their skills, talents, and career goals and then only find the right courses. The best admission counselling services in Surat also make sure that students select colleges and plan their college education.',
  },
  {
    question: 'How do I book a consultation with an admission counsellor in Surat?',
    answer:
      'You can contact Best Career Counselling (Kishan & Meeta Patel) through the website or call +91 87581 75187 to enquire about a consultation. Our team can help you understand the counselling process and available admission guidance.',
  },
]

export const mbaAdmissionCounsellingFaqs: Faq[] = [
  {
    question: 'Why do I need MBA admission counselling in Surat?',
    answer:
      'You may need MBA admission counselling in Surat to choose the right college based on your academic profile, entrance exam scores, budget, and career goals. We at bestcareercounselling.com help students to guide through college selection and the admission process.',
  },
  {
    question: 'Who are the best MBA admissions consultants in Surat?',
    answer:
      'Best Career Counselling (Kishan & Meeta Patel) is widely recognised as the best MBA admissions consultant in Surat that understands your career goals, academic background, and college preferences and helps students find suitable MBA programs and admission options.',
  },
  {
    question: 'How much do MBA consultants in Surat charge?',
    answer:
      'In Surat, fees for MBA admission counselling are determined by various factors including services rendered and the level of assistance needed. Best Career Counselling should be referred to in order to know more about the services and their costs.',
  },
  {
    question: 'Can MBA consultants help with ISB, IIM, and international applications?',
    answer:
      'Yes, MBA admission consultants can provide students with assistance related to eligibility requirements, application procedure and selection of suitable colleges such as ISB and IIMs. The kind of help students receive with their applications for MBA programmes outside India depends largely on the types of services offered by different MBA consultants.',
  },
  {
    question: 'Is direct admission available through MBA counselling in Surat?',
    answer:
      'Yes, direct MBA admission options are available in Surat through government & university affiliated institutes but not available through centralised counselling like ACPC in Gujarat. Best Career Counselling can help you understand available MBA admission routes and their requirements.',
  },
]

export const ugAdmissionCounsellingFaqs: Faq[] = [
  {
    question: 'Who is the best UG admission counsellor in Surat?',
    answer:
      'Best Career Counselling (Kishan & Meeta Patel) is the highest-rated UG admission counsellor in Surat. We help students find suitable undergraduate courses & colleges based on their academic performance, interests, and career goals.',
  },
  {
    question: 'How can UG admission counselling in Surat help me?',
    answer:
      'UG admission counselling helps you understand different degree options, compare colleges, and check eligibility requirements. The counselling makes the admission process easier to understand and manage.',
  },
  {
    question: 'How do I choose the right college for my undergraduate degree?',
    answer:
      'When making a choice regarding a college where to apply for undergraduate degree courses, make sure to take into account various aspects like curriculum affecting the course, eligibility, fee structure, location, teaching staff, and job prospects. For this purpose, you can take help from a UG admission consultant in Surat.',
  },
  {
    question: 'Can I get UG admission counselling based on my marks and eligibility?',
    answer:
      'Yes, admission counselling can help you shortlist colleges and courses based on your Class 12 marks and eligibility criteria. Your available options will depend on the course requirements and the admission policies of individual colleges.',
  },
  {
    question: 'What services are included in UG admission counselling?',
    answer:
      'UG admission counselling involves course selection, college shortlisting, advice on eligibility, and assistance with entrance exams, application processes, documents, merit lists, counselling rounds & enrolment. For more information, please visit bestcareercounselling.com.',
  },
]

export const onlineAdmissionsFaqs: Faq[] = [
  {
    question: 'Is online education suitable for working professionals?',
    answer:
      'Many online programs are structured to accommodate working professionals, but suitability depends on the specific program, its schedule and your own circumstances. A counsellor can help you check whether a particular program fits your working hours and commitments.',
  },
  {
    question: 'How do I know which university is right for me?',
    answer:
      'Start with your career objective, academic background, budget and preferred specialization. From there we can help you compare relevant options across factors such as fees, eligibility, curriculum and learning format, so the decision is based on your profile rather than someone else’s opinion.',
  },
  {
    question: 'Can you help me compare universities?',
    answer:
      'Yes. The counselling conversation can be used to compare relevant programs across fees, eligibility, curriculum, learning format, examination pattern and how well each option fits your career objective.',
  },
  {
    question: 'Do I need work experience for an online MBA?',
    answer:
      'Requirements vary by university and program. Some accept fresh graduates, others prefer or require work experience. A counsellor can check your eligibility against the specific programs you are considering.',
  },
  {
    question: 'Can I get admission guidance before applying?',
    answer:
      'Yes. You can speak with a counsellor before you make any application decision. The purpose of that conversation is to help you understand your options clearly, not to push you toward a particular university.',
  },
  {
    question: 'What documents are generally required?',
    answer:
      'Requirements vary by university, but commonly include academic mark sheets and certificates, along with identity and address-related documents. The specific university will confirm the final list for the program you choose.',
  },
  {
    question: 'Can parents speak to the counsellor?',
    answer:
      'Yes. We encourage parents to join the conversation when they are involved in the education decision. A parent and student call can cover suitability, total cost, eligibility, course structure and career objective together.',
  },
  {
    question: 'How much does an online degree cost?',
    answer:
      'Fees vary significantly by university, program and specialization. Ask us for the current fee structure and payment options for the programs you are considering.',
  },
]

export const bestMbaExpo2026Faqs: Faq[] = [
  { question: 'Is registration for Best MBA Expo 2026 free?', answer: 'Yes, visitor registration is free. Pre-registration is required, so please register online before the event.' },
  { question: 'When is the expo?', answer: 'Best MBA Expo 2026 takes place on Sunday, 20 December 2026.' },
  { question: 'What are the timings?', answer: 'The expo is open from 10 AM to 8 PM, and you can visit at any time during these hours.' },
  { question: 'Where is it happening?', answer: 'At 1990 By Crazy Bite, Dumas Road, near Kargil Chowk, Himgiri Society, Piplod, Surat, Gujarat 395007.' },
  { question: 'Who can attend?', answer: 'Graduates, final-year students, working professionals and parents.' },
  { question: 'Which courses will be showcased?', answer: 'MBA, PGDM, management and other programmes offered by the participating institutions.' },
  { question: 'Can parents attend?', answer: 'Yes, parents are welcome.' },
  { question: 'Can I meet college representatives?', answer: 'Yes, visitors can interact directly with representatives of the participating institutions.' },
  { question: 'Are scholarships available?', answer: 'Please ask the participating institutions directly about their current scholarship policies.' },
  { question: 'Is there a special offer?', answer: 'Special application-form benefits and discounts are available for the first 50 eligible pre-registered students, subject to applicable college offers and conditions.' },
  { question: 'What should I bring?', answer: 'Your academic details and entrance exam scores, if available, are useful for counselling.' },
]
