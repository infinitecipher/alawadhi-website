export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  category: "assessment" | "psychiatric" | "psychotherapy" | "advanced";
  description: string;
  longDescription: string;
  whatToExpect: string;
  whoIsItFor: string;
  relatedConditions: string[];
  relatedTeam: string[];
  featured: boolean;
}

export const services: Service[] = [
  {
    slug: "psychiatry",
    title: "Psychiatric Evaluation & Diagnosis",
    shortTitle: "Psychiatry",
    icon: "Brain",
    category: "assessment",
    description: "Comprehensive psychiatric assessment using international standards, including diagnostic interviews and where needed, blood tests and genetic analysis.",
    longDescription: "Our psychiatric evaluation process follows international diagnostic frameworks (DSM-5 and ICD-11) to ensure accurate, thorough assessment. Dr. Mariam Alawadhi or Dr. Mai Elassy conducts an in-depth clinical interview covering your personal history, symptoms, family history, and functional impact. When clinically indicated, we may recommend blood work to rule out organic causes, or genetic analysis to guide medication selection. The evaluation concludes with a clear diagnosis and a collaborative treatment plan tailored to your specific situation.",
    whatToExpect: "Your initial appointment is 45–50 minutes. You will be asked about your symptoms, personal and family history, and how your challenges affect your daily life. There is no judgment — only a genuine effort to understand your experience and find the most effective path forward.",
    whoIsItFor: "Anyone experiencing significant changes in mood, thinking, behavior, or functioning. Appropriate as a first step if you are unsure whether you need a psychiatrist or psychologist.",
    relatedConditions: ["depression", "anxiety", "bipolar-disorder", "schizophrenia", "ocd", "adhd", "ptsd"],
    relatedTeam: ["dr-mariam-alawadhi", "dr-mai-elassy"],
    featured: true,
  },
  {
    slug: "cbt",
    title: "Cognitive Behavioral Therapy (CBT)",
    shortTitle: "CBT",
    icon: "MessageCircle",
    category: "psychotherapy",
    description: "Evidence-based structured therapy that identifies and reshapes unhelpful thought patterns and behaviors, proven effective for depression, anxiety, OCD and more.",
    longDescription: "Cognitive Behavioral Therapy (CBT) is one of the most extensively researched and effective psychological treatments available. CBT is based on the principle that our thoughts, feelings, and behaviors are interconnected — and that by changing unhelpful thought patterns, we can positively shift how we feel and act. Sessions are structured and goal-oriented, typically involving exercises, homework, and active skill-building between appointments. CBT has the strongest evidence base for treating depression, anxiety disorders, OCD, phobias, PTSD, and eating disorders.",
    whatToExpect: "Sessions are 45–60 minutes. You and your therapist will work through a structured protocol, identifying specific thoughts that trigger distress and developing practical tools to challenge and reframe them. Most CBT courses run 12–20 sessions, though shorter courses exist for specific issues.",
    whoIsItFor: "Adults and adolescents experiencing depression, anxiety, panic disorder, phobias, OCD, PTSD, eating disorders, or anyone seeking practical, skills-based psychological tools.",
    relatedConditions: ["depression", "anxiety", "ocd", "ptsd", "panic-disorder", "eating-disorders", "social-anxiety"],
    relatedTeam: ["hana-alamoudi", "yasmina-edlibi"],
    featured: true,
  },
  {
    slug: "dbt",
    title: "Dialectical Behavior Therapy (DBT)",
    shortTitle: "DBT",
    icon: "HeartHandshake",
    category: "psychotherapy",
    description: "A specialized evidence-based therapy combining cognitive-behavioral techniques with mindfulness to treat emotion dysregulation, BPD, and self-harm.",
    longDescription: "Dialectical Behavior Therapy (DBT) was developed specifically for individuals with intense emotions and difficulties in interpersonal relationships. It combines cognitive-behavioral techniques with mindfulness practices and acceptance strategies. DBT teaches four core skill sets: Mindfulness (staying present), Distress Tolerance (surviving crises without making things worse), Emotion Regulation (understanding and managing intense feelings), and Interpersonal Effectiveness (navigating relationships). Raghda Faisal Bow is the only DBT-certified therapist in the entire Gulf region, making this clinic a unique destination for anyone who has struggled to find effective DBT treatment.",
    whatToExpect: "DBT typically involves individual therapy sessions combined with skills training. Sessions are 45–60 minutes. Your therapist may also provide phone coaching between sessions during the skill-building phase. DBT is an active, skills-focused therapy — expect homework and practice.",
    whoIsItFor: "Individuals with borderline personality disorder (BPD), chronic suicidal ideation, self-harm behaviors, severe emotion dysregulation, eating disorders with emotional triggers, or anyone who has not responded to standard CBT.",
    relatedConditions: ["personality-disorders", "depression", "eating-disorders", "ptsd", "anxiety"],
    relatedTeam: ["raghda-bow"],
    featured: true,
  },
  {
    slug: "act",
    title: "Acceptance and Commitment Therapy (ACT)",
    shortTitle: "ACT",
    icon: "Compass",
    category: "psychotherapy",
    description: "A values-based mindfulness approach that teaches psychological flexibility — accepting what cannot be controlled while committing to meaningful action.",
    longDescription: "Acceptance and Commitment Therapy (ACT) is a modern, evidence-based form of cognitive behavioral therapy that uses mindfulness and acceptance strategies, alongside commitment and behavior-change strategies. Unlike traditional CBT, ACT does not try to eliminate negative thoughts or emotions. Instead, it teaches you to accept them without struggle, clarify what truly matters to you (your values), and commit to actions aligned with those values. ACT is particularly powerful for chronic conditions, where the struggle against pain or difficulty can itself become a major source of suffering.",
    whatToExpect: "Sessions are 45–60 minutes. Your therapist will use metaphors, mindfulness exercises, and experiential techniques to help you develop psychological flexibility. ACT is often used alongside other therapies.",
    whoIsItFor: "Individuals with chronic depression or anxiety, chronic pain, work-related stress, life transitions, or anyone seeking a values-based approach to living more fully despite difficulties.",
    relatedConditions: ["depression", "anxiety", "ptsd", "personality-disorders"],
    relatedTeam: ["hana-alamoudi", "yasmina-edlibi"],
    featured: false,
  },
  {
    slug: "existential-psychotherapy",
    title: "Existential Psychotherapy",
    shortTitle: "Existential Therapy",
    icon: "Search",
    category: "psychotherapy",
    description: "A deeply humanistic approach exploring questions of meaning, identity, freedom, and isolation to help individuals live more authentically.",
    longDescription: "Existential psychotherapy is rooted in existential philosophy and humanistic psychology. Rather than focusing on symptoms or behavioral patterns, existential therapy explores the deeper questions that underlie human suffering: What gives your life meaning? How do you relate to your freedom and responsibility? How do you face the inevitable uncertainties and losses of life? This approach is particularly suited to individuals experiencing existential anxiety, identity confusion, grief, major life transitions, or a pervasive sense of emptiness or meaninglessness. Yasmina Edlibi, trained in London's rich psychotherapy tradition, brings exceptional depth to this approach.",
    whatToExpect: "Sessions are exploratory and dialogic — there are no worksheets or homework in the traditional sense. The therapeutic relationship itself becomes the medium of healing. Sessions run 50–60 minutes and may continue for an extended period as deep themes are explored.",
    whoIsItFor: "Individuals grappling with questions of identity and purpose, those facing mortality, major losses, or life transitions, and those for whom other approaches have felt too shallow.",
    relatedConditions: ["anxiety", "depression", "social-anxiety"],
    relatedTeam: ["yasmina-edlibi"],
    featured: false,
  },
  {
    slug: "couples-therapy",
    title: "Couples Therapy",
    shortTitle: "Couples Therapy",
    icon: "Users",
    category: "psychotherapy",
    description: "Gottman Method couples therapy to improve communication, resolve conflict, and deepen intimacy in relationships.",
    longDescription: "Our couples therapy is grounded in the Gottman Method — one of the most scientifically validated approaches to relationship therapy, developed from over 40 years of research on what makes relationships work. The Gottman Method focuses on increasing respect, affection, and closeness, breaking through and resolving conflict, generating greater understanding, and keeping these positive changes alive. Raghda Faisal Bow is trained in the Gottman Method and also brings sex therapy expertise, allowing comprehensive treatment of relational and intimacy challenges. Our clinic also offers marital counseling for couples navigating cultural, religious, or family-related relationship pressures — particularly relevant in Kuwait's social context.",
    whatToExpect: "Couples typically attend together for 50-minute sessions. An initial assessment period of 2–3 sessions establishes a picture of your relationship's strengths and growth areas. The therapy then proceeds through tailored modules based on your specific needs.",
    whoIsItFor: "Couples experiencing communication breakdown, frequent conflict, infidelity recovery, intimacy difficulties, pre-marital preparation, or any relationship that feels stuck.",
    relatedConditions: ["anxiety", "depression"],
    relatedTeam: ["raghda-bow", "hana-alamoudi"],
    featured: true,
  },
  {
    slug: "group-therapy",
    title: "Group Therapy & Social Support",
    shortTitle: "Group Therapy",
    icon: "Users2",
    category: "psychotherapy",
    description: "Therapeutic group sessions providing emotional support, shared experience, and skill-building in a confidential community setting.",
    longDescription: "Group therapy harnesses the power of shared human experience. Facilitated by one of our clinical psychologists, group sessions provide a confidential space where participants with similar challenges support each other, learn from diverse perspectives, and develop interpersonal skills. Research consistently shows that group therapy is as effective as individual therapy for many conditions — and uniquely effective for isolation, social anxiety, and grief. Our groups are small (maximum 8 participants) to maintain privacy and depth of connection.",
    whatToExpect: "Groups meet weekly for 90 minutes. Sessions are confidential and facilitated by a trained clinician. Participants are matched to groups based on their specific needs and treatment goals.",
    whoIsItFor: "Individuals seeking community alongside treatment, those working through grief or loss, people with social anxiety, those in recovery from any mental health challenge who want peer support.",
    relatedConditions: ["anxiety", "depression", "social-anxiety", "ptsd"],
    relatedTeam: ["hana-alamoudi", "yasmina-edlibi"],
    featured: false,
  },
  {
    slug: "counselling",
    title: "Counselling & Guidance",
    shortTitle: "Counselling",
    icon: "Heart",
    category: "psychotherapy",
    description: "Supportive sessions focused on self-understanding, problem-solving, and navigating life's challenges with professional guidance.",
    longDescription: "Counselling provides a supportive, non-judgmental space to explore your thoughts, feelings, and circumstances with the guidance of a trained professional. Unlike psychotherapy, counselling tends to be more solution-focused and shorter-term, addressing specific life challenges rather than deeply ingrained psychological patterns. Our counsellors draw from multiple frameworks — including person-centered therapy, CBT, and mindfulness — to offer practical tools alongside emotional support. Counselling is appropriate for anyone navigating life transitions, relationship challenges, work stress, or emotional difficulties that have not yet reached clinical severity.",
    whatToExpect: "Sessions are 45–50 minutes. The pace and focus are collaborative — you and your counsellor identify what matters most and work toward those goals at a pace that feels manageable.",
    whoIsItFor: "Anyone feeling overwhelmed, stuck, or in need of a supportive professional perspective on their life circumstances. Suitable as an entry point for those unsure whether they need therapy.",
    relatedConditions: ["anxiety", "depression", "social-anxiety", "sleep-disorders"],
    relatedTeam: ["hana-alamoudi", "yasmina-edlibi"],
    featured: false,
  },
  {
    slug: "rtms",
    title: "rTMS (Repetitive Transcranial Magnetic Stimulation)",
    shortTitle: "rTMS",
    icon: "Zap",
    category: "advanced",
    description: "Non-invasive magnetic brain stimulation for treatment-resistant depression. FDA-cleared, no sedation required, no systemic side effects.",
    longDescription: "Repetitive Transcranial Magnetic Stimulation (rTMS) is a groundbreaking non-invasive treatment for depression and other conditions. It uses focused magnetic pulses — similar to those in an MRI machine — to stimulate specific regions of the brain associated with mood regulation. Unlike electroconvulsive therapy (ECT), rTMS does not require sedation, causes no seizures, and has no systemic side effects like weight gain or sexual dysfunction. rTMS is FDA-cleared and supported by extensive clinical research. It is particularly valuable for patients with treatment-resistant depression who have not responded adequately to medications. Most patients experience improvement within the first 2–3 weeks of daily sessions.",
    whatToExpect: "Each rTMS session takes 20–40 minutes and is conducted while you sit comfortably in a chair. You remain fully awake and can return to normal activities immediately afterward. A standard course is 20–30 sessions over 4–6 weeks, five days per week. Most patients experience mild scalp discomfort or headache initially, which typically resolves after a few sessions.",
    whoIsItFor: "Adults with major depressive disorder who have not achieved adequate response from at least one antidepressant medication. Also used for OCD (FDA-cleared) and being researched for PTSD and anxiety disorders.",
    relatedConditions: ["depression", "ocd", "ptsd", "anxiety"],
    relatedTeam: ["dr-mariam-alawadhi", "dr-mai-elassy"],
    featured: true,
  },
  {
    slug: "spravato",
    title: "Spravato (Esketamine)",
    shortTitle: "Spravato",
    icon: "Droplets",
    category: "advanced",
    description: "FDA-approved nasal spray esketamine treatment for treatment-resistant depression and major depressive disorder with suicidal ideation.",
    longDescription: "Spravato (esketamine) is a revolutionary FDA-approved nasal spray treatment for treatment-resistant depression (TRD) and major depressive disorder with acute suicidal ideation. Unlike traditional antidepressants that can take 4–8 weeks to show effect, Spravato can produce rapid antidepressant effects — sometimes within hours. It works on glutamate receptors in the brain rather than serotonin or dopamine, offering an entirely different mechanism that helps patients who have not responded to standard medications. Spravato is administered under clinical supervision at our facility, with a monitoring period following each session. It is combined with an oral antidepressant for optimal results.",
    whatToExpect: "Spravato sessions take approximately 2 hours at the clinic, including 40 minutes of self-administration and a 2-hour post-dose monitoring period. During this time, you may experience dissociation, dizziness, or nausea — all of which resolve before you leave. You must not drive on the day of your session. Initial treatment is twice weekly for 4 weeks, then weekly, then every 2 weeks for maintenance.",
    whoIsItFor: "Adults with treatment-resistant depression (who have tried at least two different antidepressants without adequate response) or major depressive disorder with active suicidal ideation. Requires medical evaluation by our psychiatrist before initiation.",
    relatedConditions: ["depression", "ptsd"],
    relatedTeam: ["dr-mariam-alawadhi", "dr-mai-elassy"],
    featured: true,
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: Service["category"]): Service[] {
  return services.filter((s) => s.category === category);
}
