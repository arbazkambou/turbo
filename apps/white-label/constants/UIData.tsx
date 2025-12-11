import amazonExpressPay from "@/assets/svgs/americanExpressPay.svg";
import googlePay from "@/assets/svgs/applePay.svg";
import appStore from "@/assets/svgs/appStore.svg";
import client1 from "@/assets/svgs/client1.svg";
import client2 from "@/assets/svgs/client2.svg";
import client3 from "@/assets/svgs/client3.svg";
import client4 from "@/assets/svgs/client4.svg";
import client5 from "@/assets/svgs/client5.svg";
import client6 from "@/assets/svgs/client6.svg";
import clock from "@/assets/svgs/clock.svg";
import earth from "@/assets/svgs/earth.svg";
import applePay from "@/assets/svgs/googlePay.svg";
import masterPay from "@/assets/svgs/masterPay.svg";
import playStore from "@/assets/svgs/playStore.svg";
import sim from "@/assets/svgs/sim.svg";
import trophy from "@/assets/svgs/trophy.svg";
import visaPay from "@/assets/svgs/visaPay.svg";
import FooterLink from "@/components/ui/links/FooterLink";
import { Badge } from "@workspace/ui/components/badge";
import {
  BriefcaseBusiness,
  Building2,
  Clock,
  CloudLightning,
  DollarSign,
  Facebook,
  Factory,
  Gift,
  Globe,
  HandHeart,
  Handshake,
  Headphones,
  Headset,
  Info,
  Instagram,
  LayoutGrid,
  Leaf,
  LineChartIcon,
  Linkedin,
  List,
  Lock,
  MapPin,
  Phone,
  PhoneIncoming,
  Plane,
  RadioTower,
  Rocket,
  ShieldCheckIcon,
  Signal,
  Smile,
  Tags,
  Twitter,
  UserRound,
  Wifi,
  Wrench,
  Zap,
} from "lucide-react";

export const eSimFeaturesData = [
  {
    title: "Affordable Plans",
    body: "Enjoy Global Connectivity without Overspending",
    imgSrc: earth,
  },
  {
    title: "Free Roaming",
    body: "Say Goodbye to Roaming Charges",
    imgSrc: clock,
  },
  {
    title: "Reliable & Fast Internet",
    body: "Stream, Browse, and Connect Faster",
    imgSrc: trophy,
  },
  {
    title: "Easy Installation",
    body: "Get Connected in a few Taps",
    imgSrc: sim,
  },
];

export const whyeSimCardsData = [
  {
    icon: <Handshake size={28} />,
    title: "Yaalo - The Future of Connectivity",
    body: "Yaalo is a revolutionary mode of digital communication. As a leading esim carrier, we are at the forefront of this technology. Our virtual sim card solution offers unique features that set us apart. With Yaalo, you're adopting a future where connectivity is seamless, secure, and versatile.",
  },
  {
    icon: <Factory size={28} />,
    title: "Borderless Communication with Yaalo",
    body: "In a globalized world, borderless communication is necessary. Yaalo is your gateway to this reality. Our eSIM offers global esim options and international esim solutions that erase geographical boundaries.",
  },
  {
    icon: <RadioTower size={28} />,
    title: "Yaalo offers Effortless Connectivity",
    body: "Experience effortless connectivity with Yaalo. You can buy esim online in just a few clicks, which simplifies the purchase and activation process. Our approach to connectivity is all about ease and convenience, which ensures that you get connected without any struggle.",
  },
  {
    icon: <UserRound size={28} />,
    title: "Yaalo - Your Travel Companion",
    body: "Yaalo is a handy travel companion which offers services in over 200+ countries. We offer local, global, and regional eSIM options. If you're looking for an esim for international travel or travel in general, Yaalo covers you.",
  },
  {
    icon: <Smile size={28} />,
    title: "Flexible & Budget-Friendly Plans",
    body: "At Yaalo, we believe in fulfilling every customer's needs. That's why we offer a variety of esim data plans that are flexible and budget-friendly. With Yaalo, you're in control of your connectivity expenses, ensuring you get the best value for your money.",
  },
  {
    icon: <LayoutGrid size={28} />,
    title: "Yaalo's App (Android & IOS)",
    body: "To enhance your experience, Yaalo has developed a user-friendly app for efficient esim management. Which eases the process of new plan activation, checking data usage, and seeking customer support. Yaalo app possesses features like esim service activation and management.",
  },
];

export const esimPageFeatureData = [
  {
    title: "Secure and Private",
    icon: <Lock className="h-10 w-10" />,
    body: "Our eSIM safeguards your data like an impenetrable fortress. We keep your personal info private while connected globally with our eSIM.",
  },
  {
    title: "Cost-Effective",
    icon: <Tags className="h-10 w-10" />,
    body: "Our rates stretch your data dollars further, maximizing every bit. With our eSIM, no roaming charges and no hidden charges.",
  },
  {
    title: "Convenience",
    icon: <HandHeart className="h-10 w-10" />,
    body: "Our eSIMs deliver ultimate speed, simplicity, and flexibility for global & local connectivity. With quick online purchase, instant delivery, and activation via digital QR code.",
  },
  {
    title: "Global Coverage",
    icon: <Globe className="h-10 w-10" />,
    body: "One eSIM, 200+ Countries. Enjoy endless data possibilities anywhere your heart desires. Our Global eSIM follows you across the globe.",
  },
  {
    title: "Exclusive Deals",
    icon: <Gift className="h-10 w-10" />,
    body: "We offer exclusive deals and gifts to our customers like complementary call minutes, text, and data. So buy now and enjoy free text and call gifts with every data bundle activation.",
  },
  {
    title: "Support and Service",
    icon: <Headphones className="h-10 w-10" />,
    body: "Our dedicated support team offers you 24/7 assistance. We also help across time zones for smooth worldwide coverage.",
  },
];

export const regionalPageFeaturesData = [
  {
    icon: <Globe className="h-10 w-10" />,
    title: "Wide Availability",
    body: "Yaalo provides coverage in different regions, including Africa, Asia, Europe, North America, South America, and Oceania.",
  },
  {
    icon: <DollarSign className="h-10 w-10" />,
    title: "Affordable Regional Data Plans",
    body: "The best regional eSIM offers the best regional data plans. Prices of prepaid regional eSIMs start from $3.17 with no extra roaming charges.",
  },
  {
    icon: <Signal className="h-10 w-10" />,
    title: "High Speed 5G Internet",
    body: "Get high-speed 5G internet with the world’s most affordable and flexible data plans. The internet speed will keep your equation of Money = Value balanced.",
  },
  {
    icon: <Plane className="h-10 w-10" />,
    title: "Travel the Whole Region with One eSIM",
    body: "There is no need to change eSIMs in every country, travel the whole region with one eSIM. No more headache of finding and activating eSIM in every country you visit. Especially when you need internet throughout the region.",
  },
  {
    icon: <List className="h-10 w-10" />,
    title: "Multiple Options in Plans",
    body: "Data ranges from 1GB to 20GB with a 7 Days to 30 Days validity. So, you can choose data plans according to your data needs, in the region of your need.",
  },
  {
    icon: <Zap className="h-10 w-10" />,
    title: "Instant Set-up and Activation",
    body: "Setting up and activating Regional eSIM is quite easy, You can instantly activate your data plan. It's perfect for travelers and busy business-related people. It ensures you’re connected when you need a connection.",
  },
];

export const globalFeatureData = [
  {
    title: "Secure Connections",
    icon: <Lock className="h-10 w-10" />,
    body: "With global travel eSIMs, your online activities are safe. These SIMs use advanced security measures to protect your data, so you can browse, stream, and communicate without worrying about your privacy.",
  },
  {
    title: "Easy Setup",
    icon: <Wrench className="h-10 w-10" />,
    body: "Setting up an international eSIM is a breeze. You don't need to swap out physical SIM cards or visit a store. With just a few taps on your device, you're ready to go, making it perfect for travelers and busy people.",
  },
  {
    title: "High-Speed Connectivity",
    icon: <CloudLightning className="h-10 w-10" />,
    body: "Enjoy fast internet speeds wherever you are. Travel eSIMs connect you to the best available networks, ensuring you can quickly access websites, upload photos, and stream videos without interruption.",
  },
  {
    title: "Flexible Plans",
    icon: <LineChartIcon className="h-10 w-10" />,
    body: "Choose a plan that fits your needs. Whether you're a light user who just needs emails and maps or a heavy user who streams and games, you have a flexible plan. Plus, you can change or cancel anytime without hassle.",
  },
  {
    title: "Instant Activation",
    icon: <Rocket className="h-10 w-10" />,
    body: "Say goodbye to waiting. With the best eSIM for International travel, you can instantly activate your data plan, ensuring you're connected when needed. Perfect for last-minute trips or sudden changes in plans.",
  },
  {
    title: "Privacy Protection",
    icon: <ShieldCheckIcon className="h-10 w-10" />,
    body: "Your personal information stays private. Global eSIMs don't require you to share sensitive details with local SIM providers, offering an extra layer of privacy protection while you travel.",
  },
];

export const aboutUsFeatures = [
  {
    title: "We help you wherever you are",
    body: "We believe that providing exceptional customer service is as important as offering quality products. Our support team is available 24/7 so you can enjoy your trip without stress.",
    icon: <Headphones className="h-10 w-10" />,
  },
  {
    title: "We care about your planet",
    body: "We are committed to reducing our carbon footprint and implementing sustainable practices in all areas of our business. The future must be preserved for future generations.",
    icon: <Leaf className="h-10 w-10" />,
  },
  {
    title: "We help you wherever you are",
    body: "Activation in just a few clicks, the best network in each country, unlimited data, management of your eSIM from the app… We do everything we can to make your internet connection easy and without surprises.",
    icon: <Wifi className="h-10 w-10" />,
  },
];


export const getCardsData = (countryName:string) => [
  {
    icon: <Handshake className="h-10 w-10" />,
    title: "Convenience",
    body: `eSIM ${countryName} offers a trouble-free experience with instant activation. Yaalo also provides easy setup for your eSIM, no physical handling is needed.`,
  },
  {
    icon: <Plane className="h-10 w-10" />,
    title: "Travel Friendly",
    body: `${countryName} eSIM is travel-friendly for its high-speed data access at affordable rates without the burden of roaming charges. Subscribe to local data plans in ${countryName} easily.`,
  },
  {
    icon: <Clock className="h-10 w-10" />,
    title: "Instant Delivery",
    body: `Yaalo gives instant delivery to its users so they can use the Internet throughout ${countryName} on the go.`,
  },
  {
    icon: <PhoneIncoming className="h-10 w-10" />,
    title: "Dual Standby Mode",
    body: `Local ${countryName} eSIM provides you with affordable data, and you can keep your home SIM card active to receive important calls and messages.`,
  },
  {
    icon: <DollarSign className="h-10 w-10" />,
    title: "Affordable Data Plans",
    body: `Yaalo offers prepaid data plans to fit your budget. You only pay for the data you use. Yaalo’s eSIM also provides Pay as You Go flexibility, so you don’t waste money on data you won’t use.`,
  },
  {
    icon: <Headset className="h-10 w-10" />,
    title: "24/7 Support",
    body: `You can get assistance anytime, anywhere with our dedicated 24/7 customer support team. Reachable via email, WhatsApp, or Live chat.`,
  },
];


export const homeReviews = [
  {
    name: "Fajri H",
    username: "fajri_h23",
    date: "Aug 23, 2023",
    title: "Ease of Internet Access",
    review:
      "I have recently traveled to Spain and used this esim service. This esim service was my lifesaver. It makes it easy to access the internet during my trip. If you're gonna travel abroad, I recommend this service.",
    store: appStore,
    imgSrc: client1,
     rating: 4,
  },
  {
    name: "Sakura",
    username: "sakura_travels",
    date: "Sep 25, 2023",
    title: "Big Savings",
    review:
      "This is the first pay-as-you-go eSIM I have ever used. After I got a stint of $60 for roaming in Turkey, I decided to discover some affordable alternatives. On my next trip to Uzbekistan, I used yaalo and found it very reasonable and had a good connection. I Recommend this eSIM for international travel.",
    imgSrc: client2,
    store: playStore,
     rating: 5,
  },
  {
    name: "Fergus E",
    username: "fergus_explorer",
    date: "Sep 23, 2023",
    title: "Convenience",
    review:
      "I used to travel with local eSIM for every country. Then, I discovered their Global and Regional eSIM, with which I can travel to multiple countries with one package. Super Useful and genuinely exceptional. It's definitely a thing to keep and use again.",
    imgSrc: client4,
    store: appStore,
         rating: 5,

  },
  {
    name: "Amelia J",
    username: "amelia_journey",
    date: "Aug 23, 2023",
    title: "Excellent Customer Service",
    review:
      "At first, I felt frustrated when I had some issues with activation. But when I contacted their support team, I found out that the problem was on my side. Thanks to the clear instructions from the support team, my issue got resolved in minutes. After that, I experienced high-quality internet. Satisfied!",
    imgSrc: client6,
    store: appStore,
     rating: 5,
  },
  
  {
    name: "David Andrew",
    username: "david_andrew_90",
    date: "Jun 09, 2023",
    title: "Affordability",
    review:
      "Right after landing in Barcelona, Spain, I activated my yaalo connection. It was a smooth experience, and immediate access to texts, WhatsApp, and more. I became a fan of unthrottled connectivity and affordable packages. I highly recommend yaalo for travelers.",
    imgSrc: client5,
    store: appStore,
     rating: 5,
  },
  {
    name: "John William",
    username: "john_w_traveler",
    date: "May 17, 2023",
    title: "Multiple Plans",
    review:
      "I enjoyed yaalo’s service during my visit to Europe. I traveled Europe with a single Regional eSIM plan. No High roaming charges and no change of plan during the entire tour. I am completely satisfied and will use it again.",
    imgSrc: client3,
    store: appStore,
     rating: 5,
  },
];

export const regionalReviews = [
  {
    name: "Liam Thomas",
    username: "liam_northamerica",
    date: "Sep 25, 2023",
    title: "Recommended",
    review:
      "I consider myself the most difficult person to make happy. But Yaalo has done a great job. My job makes me travel across North America, now at least my connection headache is taken care of. Recommended.",
    store: appStore,
    imgSrc: client1,
    rating: 5,
  },
  {
    name: "Marie Dubois",
    username: "marie_d_travel",
    date: "Sep 23, 2023",
    title: "Cooperative Support",
    review:
      "I have been using Yaalo for the last few months, but I love their customer support, which made me write this review. I got stuck while adding a new data plan to my eSIM, their support team was really cooperative and resolved it.",
    store: playStore,
    imgSrc: client2,
    rating: 5,
  },
  {
    name: "Ethan Kim",
    username: "ethan_k_global",
    date: "Aug 23, 2023",
    title: "Saved Plenty",
    review:
      "Changing my residence between Australia and Fiji. Connectivity always has been an issue for me. Changing SIM cards and data plans takes some time and money. Yaalo has saved plenty of that. Would keep using it.",
    store: appStore,
    imgSrc: client3,
    rating: 5,
  },
  {
    name: "Sarah Jones",
    username: "sarah_downunder",
    date: "Jun 09, 2023",
    title: "Affordability",
    review:
      "I travelled the whole African Region with Yaalo’s Regional eSIM for Africa and it didn’t drop the signals for a second. And for around $34, it lasted the whole month enough for my routine office work. If you’re looking for a good connection with affordable rates, I recommend Yaalo.",
    store: playStore,
    imgSrc: client4,
    rating: 5,
  },
  {
    name: "Alex Chen",
    username: "alex_c_africa",
    date: "May 17, 2023",
    title: "Reliable eSIM Connection",
    review:
      "In Asia, I used to struggle to get a reliable eSIM connection, but that didn’t bother me half of the way. I tried Yaalo during my visit to Japan, It made my experience worry-free. I usually don’t write reviews but Yaalo was worth it. Thanks for the services.",
    store: appStore,
    imgSrc: client5,
    rating: 5,
  },
  {
    name: "Ava Rodriguez",
    username: "ava_in_europe",
    date: "Aug 23, 2023",
    title: "Affordable eSIM Plans",
    review:
      "Living in Europe means a constant struggle to get affordable eSIM plans. Getting 20GB of data in just 21£ for a month was a gift for me. On top, their app is user-friendly and has an easy-to-use interface. Loved it.",
    store: playStore,
    imgSrc: client6,
    rating: 5,
  },
];

export const footerLinksData = {
  supportLinks: [
    {
      href: "/",
      children: (
        <>
          <Building2 className="h-6 w-6" />
          <p className="text-base">Yaalo LLC</p>
        </>
      ),
    },

    {
      href: "https://api.whatsapp.com/send/?phone=14437462273&text&type=phone_number&app_absent=0",
      children: (
        <>
          <Phone className="h-6 w-6" />
          <p className="text-body-base"> +1 (443) 746 – 2273</p>
        </>
      ),
    },
    {
      href: "mailto:support@yaalo.com",
      children: (
        <>
          <Info className="h-6 w-6" />
          <div className="flex items-center gap-1 text-body-base">
            <p>support@yaalo.com</p>
            <Badge className="bg-primary">General</Badge>
          </div>
        </>
      ),
    },
    {
      href: "mailto:tickets@yaalo.com",
      children: (
        <>
          <Headset className="h-6 w-6" />
          <div className="flex items-center gap-1 text-body-base">
            <p>tickets@yaalo.com</p>
            <Badge className="bg-primary">Support</Badge>
          </div>
        </>
      ),
    },
    {
      href: "mailto:sales@yaalo.com",
      children: (
        <>
          <BriefcaseBusiness className="h-6 w-6" />
          <div className="flex items-center gap-1 text-body-base">
            <p>sales@yaalo.com</p>
            <Badge className="bg-primary">Business</Badge>
          </div>
        </>
      ),
    },
    {
      href: "#",
      children: (
        <>
          <MapPin className="h-6 w-6 shrink-0" />
          <p className="text-body-base">
            250 S. Ronald Reagan Blvd., #106, Longwood, FL 32750
          </p>
        </>
      ),
    },
  ],

  socialLinks: [
    {
      href: "https://x.com/yaaloesim?t=HT59fkFyGuC9ohNlHuMbeg&s=09",
      children: <Twitter className="h-6 w-6" />,
    },
    {
      href: "https://www.instagram.com/yaaloesim?igsh=OWJ0dnlhOWhqM3Jj",
      children: <Instagram className="h-6 w-6" />,
    },
    {
      href: "https://www.facebook.com/share/1HYQa8JHwk/",
      children: <Facebook className="h-6 w-6" />,
    },
    {
      href: "https://www.linkedin.com/company/yaaloesim/",
      children: <Linkedin className="h-6 w-6" />,
    },
    {
      href: "https://www.pinterest.com/Yaaloesim",
      children: <Pinterest className="h-6 w-6" />,
    },
  ],

  popularDestinationsLinks: [
    {
      href: "/esim/united-states",
      label: "United States",
    },
    {
      href: "/esim/canada",
      label: "Canada",
    },
    {
      href: "/esim/united-kingdom",
      label: "United Kingdom",
    },
    {
      href: "/esim/japan",
      label: "Japan",
    },
    {
      href: "/esim/indonesia",
      label: "Indonesia",
    },
    {
      href: "/esim/italy",
      label: "Italy",
    },
    {
      href: "/esim/turkey",
      label: "Turkey",
    },
    {
      href: "/esim/france",
      label: "France",
    },
    {
      href: "/esim/spain",
      label: "Spain",
    },
  ],

  pageLinks: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "About Us",
      href: "/about-us",
    },
    {
      label: "Buy eSIM",
      href: "/esim",
    },

    {
      label: "Blog",
      href: "/blog",
    },
  ],

  otherLinks: [
    {
      label: "eSIM Compatible Phones",
      href: "/esim-compatible/",
    },
    {
      label: "FAQs",
      href: "/faqs/",
    },
    // {
    //   label: "Help Center",
    //   href: "/help-center/",
    // },

    // {
    //   label: "What is an eSIM",
    //   href: "/blog/info/what-is-esim/",
    // },
  ],

  paymentMethods: [
    {
      name: "Google Pay",
      imgSrc: googlePay,
    },
    {
      name: "Apple Pay",
      imgSrc: applePay,
    },
    {
      name: "Amazon Express Pay",
      imgSrc: amazonExpressPay,
    },
    {
      name: "Visa Card Pay",
      imgSrc: visaPay,
    },
    {
      name: "Master Card Pay",
      imgSrc: masterPay,
    },
  ],

  policyLinks: [
    {
      label: "Terms of Service ",
      href: "/terms",
    },
    {
      label: "Privacy Policy",
      href: "/privacy-policy",
    },
    {
      label: "Refund Policy",
      href: "/refund-policy",
    },
  ],
};

function Pinterest({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M8.5 22c.6-2.3 1.2-4.5 1.6-6.2-.4-.8-.6-1.7-.6-2.7 0-2.5 1.5-4.4 3.7-4.4 1.7 0 2.7 1 2.7 2.5 0 1.7-1 4.3-1.5 6.6-.3 1.2.6 2.2 1.8 2.2 2.2 0 4.3-2.3 4.3-6 0-3.8-2.9-6.4-7-6.4-4.7 0-7.5 3.3-7.5 7 0 1.6.6 3.1 1.7 4 .2.2.3.5.2.8l-.6 2.5c-.1.5-.6.8-1.1.6-3.1-1.3-5.1-4.6-5.1-8.2C1 6.3 5.1 2 11.8 2c6 0 11.2 4.3 11.2 10.3 0 6.4-4.4 9.7-9.1 9.7-1.8 0-3.5-.8-4.4-2z" />
    </svg>
  );
}

export const schemaMarkup = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://yaalo.com/esim/",
      url: "https://yaalo.com/esim/",
      name: "Buy eSIM for Travel | Global, Regional, Data & Voice Plans",
      description:
        "Explore international eSIMs for 200+ countries and regions. Instant activation, secure connections, affordable travel eSIM plans from Yaalo.",
      isPartOf: { "@id": "https://yaalo.com/#website" },
      about: { "@id": "https://yaalo.com/#organization" },
      breadcrumb: { "@id": "https://yaalo.com/esim/#breadcrumb" },
      mainEntity: { "@id": "https://yaalo.com/esim/#catalog" },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://yaalo.com/esim/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://yaalo.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "eSIM Plans",
          item: "https://yaalo.com/esim/",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://yaalo.com/#website",
      url: "https://yaalo.com/",
      name: "Yaalo",
      description:
        "Yaalo | Local, Regional, and Global eSIM Plans for International Travel.",
      publisher: { "@id": "https://yaalo.com/#organization" },
      alternateName: "Yaalo LLC",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://yaalo.com/?s={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
      inLanguage: "en",
    },
    {
      "@type": "Organization",
      "@id": "https://yaalo.com/#organization",
      name: "Yaalo",
      legalName: "Yaalo LLC",
      url: "https://yaalo.com/",
      logo: {
        "@type": "ImageObject",
        "@id": "https://yaalo.com/#/schema/logo/image/",
        url: "https://yaalo.com/images/logo-1x1-new.png",
        contentUrl: "https://yaalo.com/images/logo-1x1-new.png",
        caption: "Yaalo Logo - Stay connected everywhere.",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Customer Support",
        email: "support@yaalo.com",
      },
      address: {
        "@type": "PostalAddress",
        addressCountry: "US",
        postalCode: "32750",
        streetAddress: "250 S. Ronald Reagan Blvd., #106, Longwood, FL",
      },
      foundingDate: "2021",
      founders: [
        { "@type": "Person", name: "Muhammad Hammad" },
        { "@type": "Person", name: "Faseih Saad" },
      ],
      sameAs: [
        "https://www.youtube.com/@yaaloofficial",
        "https://twitter.com/yaaloApp",
        "https://www.linkedin.com/company/yaalo",
        "https://www.instagram.com/yaalo.official",
        "https://www.facebook.com/yaalocom",
      ],
    },
    {
      "@type": "OfferCatalog",
      "@id": "https://yaalo.com/esim/#catalog",
      name: "eSIM Categories",
      url: "https://yaalo.com/esim/",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Global eSIM Plans",
          itemListElement: [
            {
              "@type": "Product",
              "@id": "https://yaalo.com/esim/global/#product",
              name: "Global eSIM",
              image: "https://yaalo.com/landing/countries_images/global.jpg",
              url: "https://yaalo.com/esim/global/",
              description:
                "Global eSIM covering 100+ countries with seamless 4G/5G connectivity.",
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: "5.23",
                availability: "https://schema.org/InStock",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Regional eSIM Plans",
          itemListElement: [
            {
              "@type": "Product",
              "@id": "https://yaalo.com/esim/europe/#product",
              name: "Europe eSIM",
              image: "https://yaalo.com/landing/continents_images/eu.jpg",
              url: "https://yaalo.com/esim/europe/",
              description:
                "One eSIM for 30+ European countries with high-speed internet access.",
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: "2.54",
                availability: "https://schema.org/InStock",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Country-Specific eSIM Plans",
          itemListElement: [
            {
              "@type": "Product",
              "@id": "https://yaalo.com/esim/united-states/#product",
              name: "United States eSIM",
              image: "https://yaalo.com/landing/countries_images/us.jpg",
              url: "https://yaalo.com/esim/united-states/",
              description:
                "Stay connected across the USA with high-speed LTE eSIM data plans.",
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: "2.71",
                availability: "https://schema.org/InStock",
              },
            },
            {
              "@type": "Product",
              "@id": "https://yaalo.com/esim/united-kingdom/#product",
              name: "United Kingdom eSIM",
              image: "https://yaalo.com/landing/countries_images/gb.jpg",
              url: "https://yaalo.com/esim/united-kingdom/",
              description:
                "Reliable eSIM plan for visitors traveling to the United Kingdom.",
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: "2.12",
                availability: "https://schema.org/InStock",
              },
            },
          ],
        },

        {
          "@type": "OfferCatalog",
          name: "Voice + Data eSIM Plans",
          itemListElement: [
            {
              "@type": "Product",
              "@id": "https://yaalo.com/esim/global-voice-data/#product",
              name: "Global Voice + Data eSIM",
              image: "https://yaalo.com/landing/countries_images/global.jpg",
              url: "https://yaalo.com/esim/global-voice-data/",
              description:
                "Complete voice and data eSIM coverage for travelers visiting multiple countries worldwide.",
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: "34.29",
                availability: "https://schema.org/InStock",
              },
            },
          ],
        },
      ],
    },
  ],
};
