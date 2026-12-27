import type { AppLocale } from "@/i18n/routing";

export const blogPostImages = [
  "/images/blog/blog-post/hero.webp",
  "/images/blog/blog-post/recent-post-workout.webp",
  "/images/blog/blog-post/recent-post-nutrition.webp",
];
export const featuredPostImage = "/images/blog/blog-post/hero.webp";

export const blogPostSlugs = [
  "benefits-of-daily-exercise",
  "home-workout-routine-for-beginners",
  "nutrition-for-fitness",
] as const;

type Article = {
  hero: [string, string];
  breadcrumb: string;
  quote: string;
  paragraphs: string[];
};

export const blogArticles: Record<AppLocale, Article[]> = {
  en: [
    {
      hero: ["DAILY", "EXERCISE."],
      breadcrumb: "Benefits of Daily Exercise",
      quote: "Mental health has become a major concern in today's fast-paced world. Work pressure, academic stress, financial responsibilities, and constant screen time can affect mood, focus, and emotional stability.",
      paragraphs: [
        "Exercise is often seen as a way to stay physically fit, but its impact on mental health is just as powerful. Regular physical activity helps the brain function better, improves emotional balance, and supports a positive mindset.",
        "Even simple daily movements like walking, stretching, or light workouts can create noticeable improvements in mood and mental clarity.",
      ],
    },
    {
      hero: ["HOME", "WORKOUT."],
      breadcrumb: "Home Workout Routine for Beginners",
      quote: "A useful routine starts with movements you can repeat comfortably. A little space and a few minutes are enough to begin building a consistent habit.",
      paragraphs: [
        "Warm up with a few minutes of easy marching and shoulder rolls. Try a set of chair squats, wall push-ups and standing calf raises, moving slowly and resting between exercises. Choose a range of motion that feels comfortable.",
        "Start with one round and add another when the movements feel familiar. Schedule a few sessions each week, keep water nearby and stop if you feel pain or dizziness. A sustainable routine matters more than rushing through repetitions.",
      ],
    },
    {
      hero: ["FITNESS", "NUTRITION."],
      breadcrumb: "Nutrition for Fitness",
      quote: "Balanced meals help provide the energy to train and the nutrients needed to recover. Your needs can vary with your activity, preferences and schedule.",
      paragraphs: [
        "Before a workout, a familiar meal or snack with carbohydrates can help you feel ready to move. Oats with fruit or toast with yogurt are simple options. Allow time to digest and sip water throughout the day.",
        "After training, include a source of protein alongside carbohydrates and vegetables. A rice bowl with chicken or lentils is one practical example. Replace fluids as needed and choose meals you enjoy and can prepare regularly.",
      ],
    },
  ],
  ar: [
    {
      hero: ["التمرين", "اليومي."],
      breadcrumb: "فوائد التمرين اليومي",
      quote: "أصبحت الصحة النفسية مصدر قلق كبير في عالمنا المتسارع. ضغط العمل والدراسة والمسؤوليات المالية والوقت الطويل أمام الشاشات تؤثر على المزاج والتركيز والاستقرار العاطفي.",
      paragraphs: [
        "يُنظر للتمرين غالبًا كوسيلة للحفاظ على اللياقة البدنية، لكن أثره على الصحة النفسية لا يقل قوة. النشاط البدني المنتظم يساعد الدماغ على العمل بشكل أفضل، ويحسن التوازن العاطفي، ويدعم التفكير الإيجابي.",
        "حتى الحركات اليومية البسيطة مثل المشي أو الإطالة أو التمارين الخفيفة تحدث تحسنًا ملحوظًا في المزاج وصفاء الذهن.",
      ],
    },
    {
      hero: ["روتين", "منزلي."],
      breadcrumb: "روتين منزلي للمبتدئين",
      quote: "ابدأ بحركات مريحة تستطيع تكرارها. مساحة صغيرة وبضع دقائق تكفيان لبناء عادة تدريب منتظمة في المنزل.",
      paragraphs: [
        "ابدأ بالإحماء عبر المشي في المكان وتحريك الكتفين لبضع دقائق. جرّب النهوض من كرسي وتمارين الضغط على الحائط ورفع الكعبين أثناء الوقوف. تحرك بهدوء واسترح بين التمارين.",
        "ابدأ بجولة واحدة ثم أضف جولة عندما تعتاد الحركات. خصص عدة جلسات أسبوعيًا، واحتفظ بالماء بالقرب منك، وتوقف إذا شعرت بألم أو دوار. الاستمرار أهم من الإسراع في التكرارات.",
      ],
    },
    {
      hero: ["تغذية", "اللياقة."],
      breadcrumb: "تغذية اللياقة",
      quote: "تساعد الوجبات المتوازنة على توفير الطاقة للتدريب والعناصر اللازمة للتعافي. تختلف احتياجاتك حسب نشاطك وتفضيلاتك وجدولك اليومي.",
      paragraphs: [
        "قبل التمرين، اختر وجبة مألوفة أو وجبة خفيفة تحتوي على الكربوهيدرات، مثل الشوفان مع الفاكهة أو الخبز مع الزبادي. اترك وقتًا للهضم واشرب الماء خلال اليوم.",
        "بعد التدريب، اجمع مصدرًا للبروتين مع الكربوهيدرات والخضار. يمكن أن تكون وجبة الأرز مع الدجاج أو العدس خيارًا عمليًا. عوّض السوائل حسب حاجتك واختر أطعمة تستمتع بها ويسهل تحضيرها.",
      ],
    },
  ],
};

type Post = { date: string; category: string; title: string; description: string };
type BlogCopy = {
  posts: [Post, Post, Post];
  search: string;
  categories: string;
  categoryNames: [string, string];
  recent: string;
  more: string;
};

export const blogCopy = {
  en: {
    posts: [
      {
        date: "07 Dec 2026", category: "MENTAL HEALTH",
        title: "Benefits of Daily Exercise for Mental Health",
        description: "Learn how daily exercise reduces stress, improves mood, boosts focus, and supports mental well-being for a healthier, happier lifestyle.",
      },
      {
        date: "04 Dec 2026", category: "FITNESS",
        title: "Home Workout Routine for Beginners (No Equipment)",
        description: "Start training at home with a beginner-friendly, no-equipment routine that builds strength and burns calories.",
      },
      {
        date: "01 Dec 2026", category: "NUTRITION",
        title: "Nutrition for Fitness: What to Eat for Better Performance",
        description: "Discover the best foods for fitness, including pre- and post-workout meals, hydration tips, and balanced nutrition.",
      },
    ],
    search: "Search...", categories: "Categories", categoryNames: ["Fitness", "Nutrition"],
    recent: "Recent Posts", more: "See more",
  },
  ar: {
    posts: [
      {
        date: "07 ديسمبر 2026", category: "الصحة النفسية",
        title: "فوائد التمرين اليومي للصحة النفسية",
        description: "تعرّف كيف يقلل التمرين اليومي التوتر ويحسن المزاج ويرفع التركيز ويدعم صحتك النفسية.",
      },
      {
        date: "04 ديسمبر 2026", category: "اللياقة",
        title: "روتين منزلي للمبتدئين (بدون أجهزة)",
        description: "ابدأ التمرين في المنزل بروتين مناسب للمبتدئين بدون أجهزة، يبني القوة ويحرق السعرات.",
      },
      {
        date: "01 ديسمبر 2026", category: "التغذية",
        title: "تغذية اللياقة: ماذا تأكل لأداء أفضل",
        description: "اكتشف أفضل الأطعمة للياقة، بما فيها وجبات قبل التمرين وبعده ونصائح الترطيب والتغذية المتوازنة.",
      },
    ],
    search: "بحث...", categories: "الفئات", categoryNames: ["اللياقة", "التغذية"],
    recent: "أحدث المقالات", more: "عرض المزيد",
  },
} satisfies Record<AppLocale, BlogCopy>;
