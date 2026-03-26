export interface Lesson {
  id: string;
  title: string;
  duration: string;
  completed?: boolean;
  type: 'video' | 'quiz' | 'reading';
  description?: string;
  content?: string; // For reading lessons
  resources?: { title: string; size: string }[];
}

export interface Module {
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  subtitle?: string;
  instructor: string;
  instructorRole?: string;
  instructorAvatar?: string;
  thumbnail: string;
  progress: number;
  category: string;
  duration: string;
  lessonsCount: number;
  description: string;
  rating?: number;
  reviewCount?: number;
  students?: string;
  lastUpdated?: string;
  price?: string;
  originalPrice?: string;
  discount?: string;
  whatYouWillLearn?: string[];
  requirements?: string[];
  curriculum: Module[];
  resources?: { id: string; title: string; size: string }[];
}

export const courses: Course[] = [
  {
    id: "1",
    title: "Prenatal Nutrition 101: Eating for Two",
    subtitle: "The comprehensive guide to nourishing yourself and your baby through every trimester and beyond.",
    instructor: "Dr. Grace Okafor",
    instructorRole: "Senior Nutritionist & Maternal Health Specialist",
    instructorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    thumbnail: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=400&q=80",
    progress: 45,
    category: "Nutrition",
    duration: "2h 15m",
    lessonsCount: 8,
    description: "Master the essentials of prenatal nutrition with evidence-based guidance for you and your baby's health. This comprehensive course covers everything from micronutrient requirements to managing common pregnancy symptoms through diet.",
    curriculum: [
      {
        title: "Introduction & Foundations",
        lessons: [
          { 
            id: "l1", 
            title: "Introduction to Prenatal Nutrition", 
            duration: "12:45", 
            completed: true, 
            type: "video",
            description: "Welcome to the course! In this introductory lesson, we outline the roadmap for your prenatal nutrition journey."
          },
          { 
            id: "l2", 
            title: "Reading: Why Nutrition Matters Now", 
            duration: "15 min", 
            completed: true, 
            type: "reading",
            description: "Explore the biological imperative of high-quality nutrition during the prenatal period and how it shapes long-term health outcomes for your child.",
            content: "The nutritional environment of the womb is one of the most critical factors in determining a person's health throughout their entire life. During these nine months, every cell and organ of the developing fetus is built from the nutrients consumed by the mother.\n\n### The Science of Fetal Programming\nResearch in 'Epigenetics' has shown that maternal diet can actually influence which genes are expressed in the baby, affecting everything from metabolic health to neurological development. This phenomenon, known as fetal programming, means that the choices you make today are laying the foundation for your child's health decades from now. For example, adequate intake of Choline during pregnancy is linked to improved cognitive function and stress resilience in children later in life.\n\n### Three Pillars of Prenatal Success\nTo optimize your health and your baby's development, focus on these three core pillars:\n\n1. **Bioavailable Micronutrients**: It's not just about the calories. Focus on iron, folate (the natural form), and omega-3 fatty acids from quality sources.\n2. **Blood Sugar Stability**: Managing your insulin response is key to preventing gestational issues and ensuring a steady flow of nutrients to the placenta.\n3. **Hydration and Electrolytes**: Your blood volume increases by nearly 50% during pregnancy. Keeping your fluids balanced is essential for nutrient transport.\n\nIn the next modules, we will dive deeper into specific meal plans and trimester-based adjustments."
          },
        ]
      },
      {
        title: "Trimester-by-Trimester Guide",
        lessons: [
          { 
            id: "l3", 
            title: "First Trimester: Dealing with Nausea", 
            duration: "18:20", 
            type: "video",
            description: "In this lesson, we explore evidence-based strategies to manage morning sickness and nausea during the first trimester.",
          },
          { 
            id: "l4", 
            title: "Reading: The Second Trimester 'Golden Period'", 
            duration: "10 min", 
            type: "reading",
            description: "Learn why the second trimester is the best time to focus on nutrient loading and physical activity.",
            content: "Welcome to the Second Trimester. Often referred to as the 'Golden Period,' this is typically when the nausea of the first trimester fades, and your energy levels begin to return. This is a critical window of opportunity.\n\n### Nutrient Loading\nDuring weeks 13-26, your baby's skeletal system is rapidly developing. This is the prime time to ensure you are consuming adequate Calcium and Vitamin D. If your intake is low, your body will actually 'rob' calcium from your own bones to provide for the baby.\n\n### Managing the Increase in Appetite\nYou might find yourself feeling much hungrier. It's important to focus on 'Nutrient Density' rather than just volume. Focus on high-protein snacks like Greek yogurt, nuts, and eggs to keep your energy stable and support the massive amount of tissue growth happening right now.\n\n### Moving Your Body\nIf your doctor approves, this is the safest and most comfortable time for prenatal yoga or swimming. Physical activity now helps manage weight gain and prepares your muscles for the endurance event that is labor."
          },
        ]
      }
    ],
    resources: [
      { id: "r1", title: "Pregnancy Nutrition Checklist.pdf", size: "1.2 MB" },
      { id: "r2", title: "Weekly Meal Plan Template.xlsx", size: "450 KB" },
    ]
  },
  {
    id: "2",
    title: "Nurturing Your Newborn: The First Month",
    subtitle: "A step-by-step guide to navigating the critical first month with your newborn, from sleep to bonding.",
    instructor: "Dr. Sarah Chen",
    instructorRole: "Pediatrician",
    thumbnail: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&q=80",
    progress: 10,
    category: "Newborn",
    duration: "4h 30m",
    lessonsCount: 15,
    description: "Navigating the first month with a newborn can be overwhelming. This course provides practical, doctor-approved advice on everything from breastfeeding to sleep schedules.",
    curriculum: [
      {
        title: "The First 48 Hours",
        lessons: [
          { id: "n1", title: "Welcome Home: The Transition", duration: "15:00", type: "video", description: "What to expect in the first few hours after leaving the hospital." },
          { 
            id: "n2", 
            title: "Reading: Establishing a Support System", 
            duration: "12 min", 
            type: "reading", 
            description: "You don't have to do this alone. Learn how to set up your 'Village' before you arrive home.",
            content: "The concept of 'The Village' is not just a cliché—it is a biological and psychological necessity for postpartum health. In many cultures, the first 40 days are protected by family and community to allow the mother to rest and the baby to thrive.\n\n### Defining Your Support Needs\nBefore you head home, sit down and identify three types of support you will need:\n\n1. **Practical Support**: People who can help with laundry, cleaning, and meal preparation. Research shows that mothers who have help with housework have lower rates of postpartum depression.\n2. **Nutritional Support**: Someone who ensures you are eating warm, nourishing meals and staying hydrated while you focus on feeding the baby.\n3. **Emotional Support**: A non-judgmental friend or family member who can listen to your experiences without trying to 'fix' everything.\n\n### Communication is Key\nDon't wait until you're exhausted to ask for help. Set expectations with visitors early. It is perfectly okay to say, 'We would love to see you, but we are only having 20-minute visits right now so we can focus on rest.' Your peace of mind is the priority."
          }
        ]
      }
    ]
  }
];
