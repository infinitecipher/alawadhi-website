export interface TeamMember {
  slug: string;
  name: string;
  title: string;
  shortTitle: string;
  specialization: string;
  credentials: string[];
  bio: string;
  languages: string[];
  therapyTypes: string[];
  photo: string | null;
  featured: boolean;
  order: number;
}

export const team: TeamMember[] = [
  {
    slug: "dr-mariam-alawadhi",
    name: "Dr. Mariam Alawadhi",
    title: "Consultant Psychiatrist & Founder",
    shortTitle: "Consultant Psychiatrist",
    specialization: "Women's mental health, Consultation-liaison psychiatry",
    credentials: [
      "Fellow of the Royal College of Physicians and Surgeons of Canada (FRCPSC)",
      "Canadian Board Certified Psychiatrist",
      "Assistant Professor, Kuwait University Faculty of Medicine",
      "Consultation-Liaison Psychiatry subspecialist",
    ],
    bio: "Dr. Mariam Alawadhi is the founder of the polyclinic and Kuwait's leading consultant psychiatrist specializing in women's mental health. With training in Canada and a fellowship from the Royal College of Physicians and Surgeons of Canada, Dr. Mariam brings world-class psychiatric expertise to Kuwait. She serves simultaneously as an Assistant Professor at Kuwait University's Faculty of Medicine, bridging academic research and clinical practice. Her subspecialty in consultation-liaison psychiatry allows her to address the complex interplay between physical and mental health — particularly in women's health contexts including postpartum depression, perinatal mental health, and gender-specific mood disorders. Dr. Mariam founded this clinic in 2016 with a singular mission: to make evidence-based, compassionate mental healthcare accessible in Kuwait while preserving the privacy and dignity of every patient.",
    languages: ["Arabic", "English"],
    therapyTypes: ["Psychiatric Evaluation", "Pharmacotherapy", "Psychoeducation", "rTMS", "Spravato"],
    photo: null,
    featured: true,
    order: 1,
  },
  {
    slug: "dr-mai-elassy",
    name: "Dr. Mai Elassy",
    title: "Senior Specialist Psychiatrist",
    shortTitle: "Senior Specialist Psychiatrist",
    specialization: "General adult psychiatry, mood disorders, schizophrenia, OCD, geriatric psychiatry",
    credentials: [
      "PhD in Clinical Psychiatry",
      "Assistant Professor, Mansoura University",
      "NIH-funded research contributor",
    ],
    bio: "Dr. Mai Elassy is a senior specialist psychiatrist with a PhD in Clinical Psychiatry and extensive academic and clinical experience. As an Assistant Professor at Mansoura University, she has contributed to NIH-funded research and brings a rigorous evidence-based approach to psychiatric care. Her clinical expertise spans the full spectrum of adult psychiatric conditions, with particular depth in mood disorders, schizophrenia, obsessive-compulsive disorder, and geriatric psychiatry. Dr. Mai is known for her methodical diagnostic approach, combining biological, psychological, and social perspectives to craft comprehensive treatment plans tailored to each patient's unique needs.",
    languages: ["Arabic", "English"],
    therapyTypes: ["Psychiatric Evaluation", "Pharmacotherapy", "Psychoeducation", "Cognitive Approaches"],
    photo: null,
    featured: false,
    order: 2,
  },
  {
    slug: "hana-alamoudi",
    name: "Hana Mustafa Alamoudi",
    title: "Clinical Psychologist",
    shortTitle: "Clinical Psychologist",
    specialization: "Individual disorders, marital and family therapy, integrative psychotherapy",
    credentials: [
      "MSc in Clinical Psychology, University of Jordan",
      "Integrative Psychotherapy Practitioner",
    ],
    bio: "Hana Mustafa Alamoudi is a clinical psychologist with a Master's degree from the University of Jordan, bringing a warm, humanistic approach to psychological therapy. Her practice centers on integrative psychotherapy — drawing from cognitive-behavioral, psychodynamic, and humanistic frameworks to meet each client where they are. Hana works with individuals navigating personal challenges such as depression, anxiety, and life transitions, as well as couples and families facing relational difficulties. Her deep cultural sensitivity and bilingual practice allow her to connect authentically with Kuwait's diverse patient population.",
    languages: ["Arabic", "English"],
    therapyTypes: ["CBT", "Integrative Psychotherapy", "Couples Therapy", "Family Therapy", "ACT"],
    photo: null,
    featured: false,
    order: 3,
  },
  {
    slug: "yasmina-edlibi",
    name: "Yasmina Edlibi",
    title: "Counselling Psychologist",
    shortTitle: "Counselling Psychologist",
    specialization: "Existential psychotherapy, anxiety, isolation, meaninglessness, identity",
    credentials: [
      "DCPsych in Counselling Psychology (in progress), Middlesex University London",
      "Member, British Psychological Society (BPS)",
      "Member, British Association for Counselling and Psychotherapy (BACP)",
    ],
    bio: "Yasmina Edlibi is a counselling psychologist currently completing her Doctoral training at Middlesex University London, with dual membership in the British Psychological Society (BPS) and the British Association for Counselling and Psychotherapy (BACP). Yasmina specializes in existential psychotherapy — a deeply philosophical and meaning-centered approach that helps individuals explore questions of identity, purpose, freedom, and isolation. She is particularly skilled at working with clients experiencing existential anxiety, social withdrawal, feelings of meaninglessness, and identity confusion. Her training in London bridges European psychotherapy traditions with the lived experiences of clients in Kuwait.",
    languages: ["Arabic", "English", "French"],
    therapyTypes: ["Existential Psychotherapy", "CBT", "Person-Centred Therapy", "Counselling"],
    photo: null,
    featured: false,
    order: 4,
  },
  {
    slug: "raghda-bow",
    name: "Raghda Faisal Bow",
    title: "Clinical & Marriage/Family Therapist",
    shortTitle: "Clinical & Marriage Therapist",
    specialization: "DBT, EMDR, Gottman couples therapy, sex therapy",
    credentials: [
      "MSc in Counselling Psychology, University of Colorado Denver",
      "The only DBT-certified therapist in the entire Gulf region",
      "EMDR-trained therapist",
      "Gottman Method Couples Therapist",
      "Certified Sex Therapist",
    ],
    bio: "Raghda Faisal Bow holds a distinguished position as the only DBT (Dialectical Behavior Therapy) certified therapist in the Gulf region — a credential that places her among a rare group of specialists trained to the highest international standards. With a Master's degree from the University of Colorado Denver, she brings American clinical training depth to Kuwait's mental health landscape. Raghda's expertise encompasses DBT for emotion regulation and borderline personality disorder, EMDR for trauma processing, Gottman Method for couples therapy, and sex therapy. Her integrative approach to relationship and family issues is grounded in both scientific rigor and deep cultural understanding of Gulf family dynamics.",
    languages: ["Arabic", "English"],
    therapyTypes: ["DBT", "EMDR", "Gottman Couples Therapy", "Sex Therapy", "Family Therapy", "Individual Therapy"],
    photo: null,
    featured: true,
    order: 5,
  },
];

export function getTeamMember(slug: string): TeamMember | undefined {
  return team.find((m) => m.slug === slug);
}
