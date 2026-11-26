export interface GiftData {
  senderName: string;
  receiverName: string;
  envelopeImage: string;
  cardMessage: string;
  birthdayImage: string;
  birthdayTitle: string;
  birthdayText: string;
  balloonImage: string;
  birthdayWishesTitle: string;
  birthdayWishesMessage: string;
  thingsWeWannaDo: string[];
  loveLetterTitle?: string;
  loveLetterParagraphs?: string[];
  musicCoverImage: string;
  musicUrl: string;
  songTitle: string;
}

export const defaultLoveLetterParagraphs: string[] = [
  "حنانك يا أمي واهتمامك الذي يملأ حياتنا دفئًا في كل تفصيل.",
  "أسلوبك الجميل معنا يا عمي وكيف تشعرنا بأننا بناتك من قلب صادق.",
  "خوفك علينا وحرصك واهتمامك يا عمي اللذان يمنحاننا الأمان والاطمئنان.",
  "سعيكما المستمر لإسعادنا وإدخال الفرح علينا في كل وقت.",
  "تناغمكما معًا وكيف يجعل وجودكما معًا لبيتنا راحة وبهجة.",
];

const thingsWeHopeFor: string[] = [
  "أن تبقيا دائمًا معًا بالحب والمودة نفسهما، وأجمل مع كل عام يمر.",
  "أن تلازم الصحة والعافية والراحة أيامكما ولا تفارقكما.",
  "أن تبقى بهذه الطيبة والحنية والخوف علينا يا عمي، ونراكما دائمًا سعيدَين مطمئنَين.",
  "أن تزداد لمتنا وفرحتنا معًا عامًا بعد عام، وتكبر أيامنا الجميلة سويًا.",
  "أن تجدكما كل ذكرى تمر في ٢٨/١١ أسعد وأجمل وأقرب لبعضكما أكثر.",
];

const ahmedGift: GiftData = {
  senderName: "layla",
  receiverName: "حمساء وناصر",
  envelopeImage: "/images/envelope-placeholder.png",
  cardMessage: "ذكرى زواجكما الأولى",
  birthdayImage: "/images/kid-placeholder.jpg",
  birthdayTitle: "ذكرى زواجكما الأولى (٢٨/١١)",
  birthdayText: "",
  balloonImage: "/images/cat.png",
  birthdayWishesTitle: "ذكرى زواجكما الأولى (٢٨/١١)",
  birthdayWishesMessage:
    "حمساء وناصر\nيا عسى عامٍ جمعكم بالودادِ يدوم عمرا وتزهر الأيام فيكم بهجةً وأمانَ قلبا\n\nفي ٢٨/١١ تكملان عامًا كاملًا، وأجمل عام مر علينا وأنتم معًا، عامًا حمل بين طياته طمأنينة نادرة ودفئًا لمسنا أثره في كل تفاصيل حياتنا. عمي، رغم أنك زوج أمي، إلا أن أسلوبك الجميل معنا وحبك الصادق لنا جعلانا نشعر بأنك أبونا ومصدر أماننا، تعاملنا كأننا بناتك من قلب مليء بالود، وتحرص على إسعادنا وإدخال الطمأنينة إلى قلوبنا في كل وقت، فكان حضورك إضافة رقيقة ومحببة جعلت لوجودك مكانة خاصة لا تنسى. وأنتِ يا أمي، حنانك وعطاؤك ووجودك هما الدفء والسكينة في حياتنا، وأجمل ما يكتمل به هذا الجمال، فقد كنتِ دومًا تمارسين دور الأم والأب معًا بكل حب وتفانٍ وصبر، تتحملين وتحتوين وتمنحين دون أن ينقص عطاؤك يومًا. حفظكما الله لبعضكما يا أمي ويا عمي، وأدام عليكما المحبة والرحمة والراحة، وجعل الأعوام القادمة أجمل وأحلى وأكثر صفاءً عليكما وعلى أيامنا معكما.",
  thingsWeWannaDo: thingsWeHopeFor,
  loveLetterTitle: "حاجات أحبها فيكم",
  loveLetterParagraphs: defaultLoveLetterParagraphs,
  musicCoverImage: "/images/song-cover.jpg",
  musicUrl: "/music/our-song.mp3",
  songTitle: "Our Special Track",
};

const giftData: Record<string, GiftData> = {
  ahmed: ahmedGift,
  amir: ahmedGift,
  aya: {
    ...ahmedGift,
    senderName: "Aya",
    cardMessage: "Check out these awesome surprises for YOU!",
  },
};

export default giftData;