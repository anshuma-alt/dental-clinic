const servicesData = [
  {
    slug: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    short: "Specialized care for children.",
    description:
      "Our pediatric dentistry services are designed to make children feel safe, relaxed, and cared for. We focus on preventive care, gentle treatments, and healthy dental habits that support lifelong oral wellness.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Gentle, child-friendly treatments",
      "Preventive checkups and fluoride care",
      "Early cavity detection and management",
      "Building healthy brushing habits",
    ],
    process: [
      "Friendly dental assessment",
      "Comfort-focused cleaning and examination",
      "Preventive guidance for parents and children",
      "Personalized treatment plan if needed",
    ],
  },
  {
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    short: "Brighten your smile.",
    description:
      "Our teeth whitening treatments safely remove stains and discoloration to reveal a cleaner, brighter, and more confident smile. We tailor every whitening plan to your dental condition and goals.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Noticeably brighter smile",
      "Safe and modern whitening methods",
      "Customized treatment strength",
      "Quick and comfortable sessions",
    ],
    process: [
      "Smile shade assessment",
      "Professional cleaning if required",
      "Whitening treatment application",
      "Aftercare tips for long-lasting results",
    ],
  },
  {
    slug: "root-canal",
    title: "Root Canal",
    short: "Pain relief and tooth saving.",
    description:
      "Root canal treatment helps remove infection from inside the tooth, relieves pain, and preserves your natural tooth structure. Our modern approach is focused on comfort, precision, and faster recovery.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Relieves severe tooth pain",
      "Removes infection safely",
      "Saves the natural tooth",
      "Prevents further complications",
    ],
    process: [
      "Digital examination and diagnosis",
      "Gentle cleaning of infected pulp",
      "Filling and sealing the root canal",
      "Final restoration for strength and protection",
    ],
  },
  {
    slug: "orthodontics",
    title: "Orthodontics",
    short: "Confidently aligned smiles.",
    description:
      "Orthodontic treatment improves the alignment of teeth and jaws, helping patients achieve better function, comfort, and appearance. We provide carefully planned solutions for long-term smile correction.",
    image:
      "https://images.unsplash.com/photo-1720685193975-3b449a7cb905?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fE9ydGhvZG9udGljc3xlbnwwfHwwfHx8MA%3D%3D",
    benefits: [
      "Straighter and more balanced smile",
      "Better bite alignment",
      "Improved chewing and comfort",
      "Long-term oral health support",
    ],
    process: [
      "Smile and bite analysis",
      "Treatment planning and recommendations",
      "Appliance or braces fitting",
      "Progress monitoring and refinements",
    ],
  },
  {
    slug: "implants",
    title: "Implants",
    short: "Strong and natural tooth replacement.",
    description:
      "Dental implants are a durable and natural-looking option for replacing missing teeth. They restore bite strength, support facial structure, and help you smile with confidence again.",
    image:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Permanent-looking tooth replacement",
      "Improved chewing ability",
      "Natural feel and appearance",
      "Long-lasting support for oral health",
    ],
    process: [
      "Consultation and jaw assessment",
      "Implant planning and placement",
      "Healing and integration phase",
      "Final crown attachment",
    ],
  },
  {
    slug: "gum-treatment",
    title: "Gum Treatment",
    short: "Healthy gums, healthier smile.",
    description:
      "Our gum treatment services focus on preventing, managing, and treating gum disease before it affects your smile and oral health. Healthy gums are the foundation of strong teeth and lasting confidence.",
    image:
      "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Improves gum health",
      "Reduces inflammation and bleeding",
      "Prevents advanced gum disease",
      "Protects long-term oral stability",
    ],
    process: [
      "Gum health evaluation",
      "Deep cleaning and plaque removal",
      "Targeted treatment for inflamed areas",
      "Maintenance and hygiene guidance",
    ],
  },
  {
    slug: "dentures",
    title: "Dentures",
    short: "Comfortable smile restoration.",
    description:
      "Dentures are custom-made restorations that replace missing teeth and restore the look and function of your smile. We design them for comfort, stability, and a natural appearance.",
    image:
      "https://images.unsplash.com/photo-1633690015214-462c5b6809cb?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    benefits: [
      "Restores smile appearance",
      "Supports speech and chewing",
      "Custom fit for comfort",
      "Improves confidence in daily life",
    ],
    process: [
      "Consultation and impression taking",
      "Custom denture design",
      "Fitting and adjustments",
      "Usage and care guidance",
    ],
  },
  {
    slug: "crowns",
    title: "Crowns",
    short: "Protect and strengthen damaged teeth.",
    description:
      "Dental crowns protect weakened or damaged teeth while restoring their strength, function, and appearance. They are crafted to blend naturally with your smile.",
    image:
      "https://images.unsplash.com/photo-1674734198544-dc8dda539076?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTl8fENvc21ldGljJTIwV2hpdGVuaW5nfGVufDB8fDB8fHww",
    benefits: [
      "Strengthens weak teeth",
      "Restores natural appearance",
      "Protects after treatment",
      "Improves durability and function",
    ],
    process: [
      "Tooth preparation and scanning",
      "Crown shade and shape matching",
      "Custom crown fabrication",
      "Final fitting and bonding",
    ],
  },
  {
    slug: "cosmetic-whitening",
    title: "Cosmetic Whitening",
    short: "Advanced smile brightening.",
    description:
      "Cosmetic whitening focuses on enhancing smile brightness with aesthetic precision. It is ideal for patients seeking a fresher, more polished, and camera-ready smile.",
    image:
      "https://images.unsplash.com/photo-1684607633062-b31b5d134814?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fENvc21ldGljJTIwV2hpdGVuaW5nfGVufDB8fDB8fHww",
    benefits: [
      "Brighter and fresher appearance",
      "Improves smile aesthetics",
      "Customized to your goals",
      "Fast visible enhancement",
    ],
    process: [
      "Initial smile consultation",
      "Shade comparison and planning",
      "Advanced whitening treatment",
      "Smile maintenance recommendations",
    ],
  },
];

export default servicesData;