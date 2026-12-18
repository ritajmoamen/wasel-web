// =================================
// WASEL | وَاصِل
// بيانات المحافظات المصرية
// =================================

const governorates = [
   
    "المنيا",
   
];

// =================================
// WASEL | Places Database
// قاعدة بيانات الأماكن
// =================================

const places = [
  {
        id: 1,
        name: "مستشفى الكبد والجهاز الهضمي الجامعي",
        category: "hospital",
        governorate: "المنيا",
        city: "المنيا",
        address: "مدينة المنيا",
        location: { latitude:28.12893765557456, longitude: 30.738712795110146},
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "yes",
            accessibleToilet: "yes",
            brailleSupport: "yes",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified:null ,source: null  }
    },

    {
        id: 2,
        name: "مستشفى طب وجراحة العيون الجامعي",
        category: "hospital",
        governorate: "المنيا",
        city: "المنيا",
        address: "مدينة المنيا",
        location: { latitude: 28.12716739750949,  longitude:  30.73815356441846 },
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "yes",
            accessibleToilet: "yes",
            brailleSupport: "yes",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    },

    {
        id: 3,
        name: "مستشفى القلب والصدر الجامعي",
        category: "hospital",
        governorate: "المنيا",
        city: "المنيا",
        address: "مدينة المنيا",
        location: { latitude: 28.098553734698474,  longitude:  30.799665279762863 },
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "yes",
            accessibleToilet: "yes",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    },

    {
        id: 4,
        name: "مستشفى الكلى والمسالك البولية الجامعي",
        category: "hospital",
        governorate: "المنيا",
        city: "المنيا",
        address: "مدينة المنيا",
        location: { latitude:28.128673556134007,  longitude: 28.128673556134007 },
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "yes",
            accessibleToilet: "yes",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    },

    {
        id: 5,
        name: "مستشفى الأطفال الجامعي",
        category: "hospital",
        governorate: "المنيا",
        city: "المنيا",
        address: "مدينة المنيا",
        location: { latitude: 28.086330685773337,  longitude:  30.77066427071938 },
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "yes",
            accessibleToilet: "yes",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    }, 
      {
        id: 6,
        name: "مدرسة الثانوية بنات القديمة",
        category: "school",
        governorate: "المنيا",
        city: "المنيا",
        address: "مدينة المنيا",
        location: { latitude: null, longitude: null },
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "unknown",
            accessibleToilet: "unknown",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    },

    {
        id: 7,
        name: "مدرسة المنيا الثانوية الرياضية بنات",
        category: "school",
        governorate: "المنيا",
        city: "المنيا",
        address: "مدينة المنيا",
        location: { latitude: null, longitude: null },
        accessibility: {
            wheelchairEntrance: "unknown",
            elevator: "unknown",
            accessibleToilet: "unknown",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    },

    {
        id: 8,
        name: "مدرسة المنيا الفندقية المشتركة شرق النيل",
        category: "school",
        governorate: "المنيا",
        city: "المنيا",
        address: "شرق النيل، مدينة المنيا",
        location: { latitude: 28.107039103858117,  longitude: 30.7528781918105, },
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "unknown",
            accessibleToilet: "unknown",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    },

    {
        id: 9,
        name: "مدرسة بني مزار الثانوية الجديدة بنين",
        category: "school",
        governorate: "المنيا",
        city: "بني مزار",
        address: "مدينة بني مزار",
        location: { latitude:28.491488205897294,  longitude:  30.81260730861585 , },
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "unknown",
            accessibleToilet: "unknown",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    },

    {
        id: 10,
        name: "مدرسة سمالوط الثانوية بنات القديمة",
        category: "school",
        governorate: "المنيا",
        city: "سمالوط",
        address: "مدينة سمالوط",
        location: { latitude:28.311803603140568,  longitude: 30.71022201046407 , },
        accessibility: {
            wheelchairEntrance: "unknown",
            elevator: "unknown",
            accessibleToilet: "unknown",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    },
    { 
        id: 11,
        name: "مدرسة مطاى الرسمية للغات",
        category: "school",
        governorate: "المنيا",
        city: "مطاى",
        address: "مدينة مطاى",
        location: { latitude: 28.42235598891044,  longitude:  30.792780727139032 },
        accessibility: {
            wheelchairEntrance: "unknown",
            elevator: "unknown",
            accessibleToilet: "unknown",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    }
    ,
    { 
        id: 12,
        name: "مطعم مشويات فريش فوود",
        category: "restaurant",
        governorate: "المنيا",
        city: "المنيا",
        address: "مدينة المنيا",
        location: { latitude: 28.096800270582104,  longitude:  30.79821570929636 },
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "unknown",
            accessibleToilet: "unknown",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    }
 ,
    { 
        id: 13,
        name: "مطعم طاجين",
        category: "restaurant",
        governorate: "المنيا",
        city: "المنيا",
        address: "مدينة المنيا",
        location: { latitude: 28.109286696681988,   longitude: 30.75296437067983 },
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "unknown",
            accessibleToilet: "unknown",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    }
,
    { 
        id: 14,
        name: "مطعم البيت السورى",
        category: "restaurant",
        governorate: "المنيا",
        city: "المنيا",
        address: "مدينة المنيا",
        location: { latitude:28.110195176848826,    longitude: 30.751333587536724 },
        accessibility: {
            wheelchairEntrance: "no",
            elevator: "unknown",
            accessibleToilet: "unknown",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    }
    ,
    { 
        id: 15,
        name: " مدرسة المستقيل الخاصة ",
        category: "school",
        governorate: "المنيا",
        city: "مطاى",
        address: "مدينة مطاى",
        location: { latitude: 28.421522614191062,    longitude:  30.78507015743643  },
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "yes",
            accessibleToilet: "unknown",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    }
,
    { 
        id: 16,
        name: "كافيه راماده  ",
        category: "restaurant",
        governorate: "المنيا",
        city: "المنيا",
        address: "مدينة المنيا",
        location: { latitude:  28.093245917331803,   longitude:30.799004235409477 },
        accessibility: {
            wheelchairEntrance: "yes",
            elevator: "unknown",
            accessibleToilet: "unknown",
            brailleSupport: "unknown",
            signLanguageSupport: "unknown"
        },
        verification: { status: "unverified", lastVerified: null, source: null }
    }
];

