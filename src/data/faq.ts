export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "general" | "appointments" | "treatment" | "medications" | "insurance" | "emergency";
}

export const faqs: FAQItem[] = [
  {
    id: "cases-treated",
    question: "What cases does the clinic treat?",
    answer: "Our clinic treats a comprehensive range of mental health conditions including depression, anxiety disorders, bipolar disorder, OCD, PTSD, ADHD, personality disorders, schizophrenia, eating disorders, sleep disorders, postpartum depression, and more. We offer both psychiatric (medical) and psychological (therapy) services, as well as advanced treatments including rTMS and Spravato for treatment-resistant cases. If you are unsure whether we can help with your specific situation, please reach out via WhatsApp and we will guide you.",
    category: "general",
  },
  {
    id: "marital-counseling",
    question: "Does the clinic provide marital counseling?",
    answer: "Yes, we offer couples and marital counseling. Raghda Faisal Bow, our Clinical and Marriage/Family Therapist, is trained in the Gottman Method — one of the most scientifically validated approaches to couples therapy — as well as sex therapy for intimacy concerns. Whether you are facing communication difficulties, conflict, trust issues after infidelity, or pre-marital preparation, we can help. All sessions are conducted with complete confidentiality.",
    category: "general",
  },
  {
    id: "psychiatrist-vs-psychologist",
    question: "What is the difference between a psychiatrist and a psychologist?",
    answer: "A psychiatrist is a medical doctor (MD) who specializes in mental health and can prescribe medications. At our clinic, Dr. Mariam Alawadhi and Dr. Mai Elassy are psychiatrists. A psychologist holds a doctoral or master's degree in psychology and provides psychological assessment and therapy, but does not prescribe medications. Our psychologists — Hana Alamoudi, Yasmina Edlibi, and Raghda Bow — provide therapy and counseling. Many patients benefit from working with both a psychiatrist (for medication management) and a psychologist (for therapy).",
    category: "general",
  },
  {
    id: "who-to-see-first",
    question: "Who should I see first — a psychiatrist or a psychologist?",
    answer: "If you are unsure, starting with a psychiatrist is usually the safest first step. A psychiatrist can conduct a comprehensive assessment to determine whether medication is needed, and then refer you to the appropriate therapist within our team. If your concerns are primarily emotional or relational rather than medical, starting directly with one of our psychologists is also appropriate. When in doubt, contact us via WhatsApp and we will help you decide which specialist is the best fit for your situation.",
    category: "appointments",
  },
  {
    id: "change-psychologist",
    question: "Can I change my psychologist if I am not comfortable?",
    answer: "Absolutely. The therapeutic relationship is the foundation of effective therapy, and we believe it is essential that you feel comfortable with your therapist. If for any reason you do not feel a good fit with your assigned psychologist, please speak with our reception team and we will arrange for you to see another member of our team at no additional cost for the transition. Your wellbeing always comes first.",
    category: "appointments",
  },
  {
    id: "first-appointment",
    question: "What happens at the first appointment?",
    answer: "Your first appointment is a comprehensive assessment session. Your specialist will take time to understand your history, current concerns, what has brought you to seek help, and what your goals are. There is no pressure — this is a safe, private conversation with a qualified professional. For psychiatric appointments, this initial evaluation takes 45–50 minutes. For psychology/therapy appointments, it typically runs 50–60 minutes. By the end, you will have a clearer understanding of what your specialist recommends and what the path forward looks like.",
    category: "appointments",
  },
  {
    id: "who-can-accompany",
    question: "Can someone accompany me to my appointment?",
    answer: "Yes. You are welcome to bring a family member or support person to the waiting area. Whether they join you in the session is your choice — for the assessment portion, some patients prefer privacy; for later sessions, some find it helpful to have a trusted person present, particularly for family discussions. Your specialist will check your preference at the start of each session. Children under 16 must be accompanied by a parent or legal guardian.",
    category: "appointments",
  },
  {
    id: "session-lengths",
    question: "How long are sessions?",
    answer: "Session lengths vary by appointment type. Initial psychiatric evaluation: 45–50 minutes. Follow-up psychiatric appointment: 20–30 minutes. Initial psychology/therapy session: 50–60 minutes. Follow-up therapy sessions: 45–50 minutes. Group therapy sessions: 90 minutes. rTMS sessions: 20–40 minutes (daily, Monday–Friday). Spravato sessions: approximately 2 hours (including monitoring period). All appointments are by appointment only.",
    category: "appointments",
  },
  {
    id: "treatment-duration",
    question: "How long will treatment take?",
    answer: "Treatment duration varies significantly depending on the condition, its severity, and the treatment approach. Brief counseling for a specific life challenge may take 6–12 sessions. CBT for depression or anxiety typically runs 12–20 sessions. DBT is generally a 6–12 month program. Ongoing psychiatric medication management may involve long-term follow-up appointments every 1–3 months once stable. rTMS is a 4–6 week daily protocol. Your specialist will discuss a realistic timeframe during your first appointment and will review it with you regularly.",
    category: "treatment",
  },
  {
    id: "medical-reports",
    question: "Can the clinic provide medical reports and sick leave letters?",
    answer: "Yes. Our psychiatrists can provide medical reports and sick leave documentation when clinically indicated. Medical reports (for employer, court, or insurance purposes) require a formal request and may take 5–7 business days to prepare. Sick leave letters for genuine mental health-related absences can be provided during a consultation. Please note that reports must accurately reflect your clinical situation and cannot be issued for purposes not supported by your clinical assessment.",
    category: "treatment",
  },
  {
    id: "insurance",
    question: "Does the clinic accept health insurance?",
    answer: "Unfortunately, mental health services are currently not covered by most health insurance plans in Kuwait. We are a private pay clinic. We understand this is a barrier for some patients, and we strive to keep our fees transparent and fair. If you are unable to afford private treatment, we would recommend contacting the Kuwait Center for Mental Health (Ministry of Health), which provides subsidized services. We are happy to provide a detailed receipt for any out-of-pocket submission you wish to attempt with your insurance provider.",
    category: "insurance",
  },
  {
    id: "affordable-alternatives",
    question: "What are the affordable alternatives if I cannot afford private care?",
    answer: "The Kuwait Center for Mental Health (Ministry of Health) provides subsidized psychiatric and psychological services. You can reach them at the Ibn Rushd Hospital complex in Shuwaikh. Community health centers (polyclinics) also offer basic mental health services. We encourage anyone who needs help to seek it — regardless of where. If you come to us and we determine that we are not the right fit for your budget or needs, we will always point you toward the right resource.",
    category: "insurance",
  },
  {
    id: "medication-addiction",
    question: "Are psychiatric medications addictive?",
    answer: "The vast majority of psychiatric medications — including antidepressants, mood stabilizers, and antipsychotics — are not addictive. They do not cause cravings or compulsive drug-seeking behavior. Some medications (such as benzodiazepines prescribed for anxiety) do have a potential for physical dependence and are prescribed carefully, for short periods, and only when clinically necessary. Your psychiatrist will always explain the expected effects, duration of treatment, and how to safely discontinue medications when the time comes.",
    category: "medications",
  },
  {
    id: "addiction-treatment",
    question: "Does the clinic treat addiction?",
    answer: "Our clinic can diagnose substance use disorders and comorbid mental health conditions (dual diagnosis), but we do not currently provide specialized addiction treatment or detoxification services. We will provide a thorough assessment and refer you to the most appropriate specialized facility for addiction treatment. We remain available to treat any co-occurring mental health conditions alongside your addiction treatment elsewhere.",
    category: "treatment",
  },
  {
    id: "emergency-protocol",
    question: "What should I do in a mental health emergency?",
    answer: "If you or someone you know is in immediate danger, call emergency services (112 in Kuwait) or go to the nearest hospital emergency department immediately. Do not wait for a clinic appointment. Our clinic offers urgent appointment access within 48 hours for non-life-threatening situations. For urgent (non-emergency) situations, please contact us via WhatsApp at +96522269308 and describe the situation — we will do our best to see you as soon as possible. You can also reach us by phone at +965 22269308.",
    category: "emergency",
  },
  {
    id: "pregnancy-medications",
    question: "Can I take psychiatric medications during pregnancy or breastfeeding?",
    answer: "This is an important question that must be answered on an individual basis by a psychiatrist. Some psychiatric medications are safe during pregnancy and breastfeeding; others require careful consideration of the risk-benefit balance. Dr. Mariam Alawadhi specializes in perinatal psychiatry and can guide you through this decision with the most current evidence. Stopping medications without medical guidance during pregnancy can be dangerous — please consult with us before making any changes.",
    category: "medications",
  },
  {
    id: "stopping-medications",
    question: "Can I stop medication when I start feeling better?",
    answer: "No — please do not stop psychiatric medication without consulting your psychiatrist first. Feeling better is often a sign that the medication is working, not that you no longer need it. Stopping abruptly can cause discontinuation symptoms and may lead to relapse. Your psychiatrist will guide you through a safe tapering process when the appropriate time comes, based on how long you have been stable. Premature discontinuation is one of the most common causes of relapse in treatable mental health conditions.",
    category: "medications",
  },
  {
    id: "traveling-medications",
    question: "Can I travel with my psychiatric medications?",
    answer: "Yes, in most cases. We recommend carrying medications in their original labeled packaging, along with a letter from our clinic confirming your prescription. Some controlled substances (such as certain stimulants for ADHD or benzodiazepines) may require additional documentation for international travel — please let us know your travel destination in advance and we will prepare the appropriate documentation. It is also advisable to bring extra supply in case of travel delays.",
    category: "medications",
  },
  {
    id: "ramadan-medications",
    question: "How should I manage my medications during Ramadan?",
    answer: "Managing psychiatric medications during Ramadan requires individual planning with your psychiatrist. Options include: adjusting timing of doses to align with Suhoor (pre-dawn meal) and Iftar (breaking fast); switching to once-daily formulations that can be taken at Iftar; or in some cases, obtaining a religious exemption if medication is medically necessary. Do not adjust or stop medications on your own during Ramadan. Please schedule a medication review appointment before Ramadan begins so we can plan together.",
    category: "medications",
  },
  {
    id: "how-to-book",
    question: "How do I book an appointment?",
    answer: "The easiest way to book is via WhatsApp at +96522269308. You can also call us directly at +965 22269308 or +965 22269307, or use the contact form on our website. We are available Saturday through Thursday, 9AM to 9PM. All appointments are by appointment only — walk-ins are not accepted.",
    category: "appointments",
  },
];

export function getFAQsByCategory(category: FAQItem["category"]): FAQItem[] {
  return faqs.filter((f) => f.category === category);
}

export const faqCategories = [
  { id: "general" as const, label: "General" },
  { id: "appointments" as const, label: "Appointments" },
  { id: "treatment" as const, label: "Treatment" },
  { id: "medications" as const, label: "Medications" },
  { id: "insurance" as const, label: "Insurance" },
  { id: "emergency" as const, label: "Emergency" },
];
