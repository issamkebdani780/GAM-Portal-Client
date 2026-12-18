// All 58 Algerian wilayas with French/Arabic names and major communes.
// The commune select allows picking a main commune or typing another one if needed.

export type Wilaya = {
  code: string;
  name: string;
  ar: string;
  communes: string[];
};

export const WILAYAS: Wilaya[] = [
  { code: "01", name: "Adrar", ar: "أدرار", communes: ["Adrar", "Reggane", "Aoulef", "Zaouiet Kounta"] },
  { code: "02", name: "Chlef", ar: "الشلف", communes: ["Chlef", "Ténès", "Oued Fodda", "Boukadir", "Chettia", "El Karimia"] },
  { code: "03", name: "Laghouat", ar: "الأغواط", communes: ["Laghouat", "Aflou", "Ksar El Hirane", "Hassi R'Mel"] },
  { code: "04", name: "Oum El Bouaghi", ar: "أم البواقي", communes: ["Oum El Bouaghi", "Aïn Beïda", "Aïn M'lila", "Aïn Fakroun"] },
  { code: "05", name: "Batna", ar: "باتنة", communes: ["Batna", "Barika", "Aïn Touta", "Merouana", "Arris", "Tazoult"] },
  { code: "06", name: "Béjaïa", ar: "بجاية", communes: ["Béjaïa", "Akbou", "El Kseur", "Sidi Aïch", "Amizour", "Kherrata"] },
  { code: "07", name: "Biskra", ar: "بسكرة", communes: ["Biskra", "Tolga", "Sidi Okba", "El Kantara"] },
  { code: "08", name: "Béchar", ar: "بشار", communes: ["Béchar", "Kenadsa", "Abadla", "Taghit"] },
  { code: "09", name: "Blida", ar: "البليدة", communes: ["Blida", "Boufarik", "Ouled Yaïch", "Larbaa", "El Affroun", "Bougara"] },
  { code: "10", name: "Bouira", ar: "البويرة", communes: ["Bouira", "Lakhdaria", "Sour El Ghozlane", "M'Chedallah", "Aïn Bessem"] },
  { code: "11", name: "Tamanrasset", ar: "تمنراست", communes: ["Tamanrasset", "Abalessa", "Tazrouk"] },
  { code: "12", name: "Tébessa", ar: "تبسة", communes: ["Tébessa", "Bir El Ater", "Cheria", "El Aouinet"] },
  { code: "13", name: "Tlemcen", ar: "تلمسان", communes: ["Tlemcen", "Maghnia", "Mansourah", "Chetouane", "Ghazaouet", "Sebdou"] },
  { code: "14", name: "Tiaret", ar: "تيارت", communes: ["Tiaret", "Sougueur", "Frenda", "Ksar Chellala", "Mahdia"] },
  { code: "15", name: "Tizi Ouzou", ar: "تيزي وزو", communes: ["Tizi Ouzou", "Azazga", "Draa Ben Khedda", "Tigzirt", "Larbaa Nath Irathen", "Boghni"] },
  { code: "16", name: "Alger", ar: "الجزائر", communes: ["Alger Centre", "Bab El Oued", "Chéraga", "Hydra", "El Biar", "Kouba", "Hussein Dey", "Bir Mourad Raïs", "El Harrach", "Bab Ezzouar", "Dar El Beïda", "Draria", "Zéralda", "Rouiba", "Réghaïa", "Sidi M'Hamed"] },
  { code: "17", name: "Djelfa", ar: "الجلفة", communes: ["Djelfa", "Aïn Oussera", "Messaad", "Hassi Bahbah"] },
  { code: "18", name: "Jijel", ar: "جيجل", communes: ["Jijel", "Taher", "El Milia", "Ziama Mansouriah"] },
  { code: "19", name: "Sétif", ar: "سطيف", communes: ["Sétif", "El Eulma", "Aïn Oulmene", "Bougaa", "Aïn Azel", "Djemila"] },
  { code: "20", name: "Saïda", ar: "سعيدة", communes: ["Saïda", "Aïn El Hadjar", "Youb", "El Hassasna"] },
  { code: "21", name: "Skikda", ar: "سكيكدة", communes: ["Skikda", "Azzaba", "Collo", "El Harrouch", "Tamalous"] },
  { code: "22", name: "Sidi Bel Abbès", ar: "سيدي بلعباس", communes: ["Sidi Bel Abbès", "Télagh", "Ben Badis", "Sfisef", "Ras El Ma"] },
  { code: "23", name: "Annaba", ar: "عنابة", communes: ["Annaba", "El Bouni", "El Hadjar", "Sidi Amar", "Berrahal", "Seraïdi"] },
  { code: "24", name: "Guelma", ar: "قالمة", communes: ["Guelma", "Oued Zenati", "Bouchegouf", "Héliopolis"] },
  { code: "25", name: "Constantine", ar: "قسنطينة", communes: ["Constantine", "El Khroub", "Aïn Smara", "Hamma Bouziane", "Didouche Mourad", "Zighoud Youcef"] },
  { code: "26", name: "Médéa", ar: "المدية", communes: ["Médéa", "Berrouaghia", "Ksar El Boukhari", "Tablat"] },
  { code: "27", name: "Mostaganem", ar: "مستغانم", communes: ["Mostaganem", "Aïn Tédelès", "Sidi Ali", "Hassi Mameche", "Mazagran"] },
  { code: "28", name: "M'Sila", ar: "المسيلة", communes: ["M'Sila", "Bou Saâda", "Sidi Aïssa", "Aïn El Melh"] },
  { code: "29", name: "Mascara", ar: "معسكر", communes: ["Mascara", "Sig", "Mohammadia", "Tighennif", "Ghriss"] },
  { code: "30", name: "Ouargla", ar: "ورقلة", communes: ["Ouargla", "Hassi Messaoud", "Rouissat", "N'Goussa"] },
  { code: "31", name: "Oran", ar: "وهران", communes: ["Oran", "Es Sénia", "Bir El Djir", "Arzew", "Aïn El Turk", "Sidi Chami", "Bethioua"] },
  { code: "32", name: "El Bayadh", ar: "البيض", communes: ["El Bayadh", "Bougtob", "Brezina", "El Abiodh Sidi Cheikh"] },
  { code: "33", name: "Illizi", ar: "إليزي", communes: ["Illizi", "In Amenas", "Bordj Omar Driss"] },
  { code: "34", name: "Bordj Bou Arréridj", ar: "برج بوعريريج", communes: ["Bordj Bou Arréridj", "Ras El Oued", "El Achir", "Mansoura", "Medjana"] },
  { code: "35", name: "Boumerdès", ar: "بومرداس", communes: ["Boumerdès", "Boudouaou", "Bordj Menaïel", "Dellys", "Thénia", "Khemis El Khechna"] },
  { code: "36", name: "El Tarf", ar: "الطارف", communes: ["El Tarf", "El Kala", "Dréan", "Ben M'Hidi"] },
  { code: "37", name: "Tindouf", ar: "تندوف", communes: ["Tindouf", "Oum El Assel"] },
  { code: "38", name: "Tissemsilt", ar: "تيسمسيلت", communes: ["Tissemsilt", "Theniet El Had", "Lardjem", "Bordj Bou Naama"] },
  { code: "39", name: "El Oued", ar: "الوادي", communes: ["El Oued", "Guemar", "Robbah", "Debila"] },
  { code: "40", name: "Khenchela", ar: "خنشلة", communes: ["Khenchela", "Kais", "Chechar", "El Hamma"] },
  { code: "41", name: "Souk Ahras", ar: "سوق أهراس", communes: ["Souk Ahras", "Sedrata", "Taoura", "M'Daourouch"] },
  { code: "42", name: "Tipaza", ar: "تيبازة", communes: ["Tipaza", "Koléa", "Cherchell", "Hadjout", "Bou Ismaïl", "Fouka"] },
  { code: "43", name: "Mila", ar: "ميلة", communes: ["Mila", "Chelghoum Laïd", "Ferdjioua", "Tadjenanet"] },
  { code: "44", name: "Aïn Defla", ar: "عين الدفلى", communes: ["Aïn Defla", "Khemis Miliana", "Miliana", "El Attaf"] },
  { code: "45", name: "Naâma", ar: "النعامة", communes: ["Naâma", "Mécheria", "Aïn Sefra", "Sfissifa"] },
  { code: "46", name: "Aïn Témouchent", ar: "عين تموشنت", communes: ["Aïn Témouchent", "Beni Saf", "Hammam Bou Hadjar", "El Amria"] },
  { code: "47", name: "Ghardaïa", ar: "غرداية", communes: ["Ghardaïa", "Metlili", "Berriane", "Guerrara", "Bounoura"] },
  { code: "48", name: "Relizane", ar: "غليزان", communes: ["Relizane", "Oued Rhiou", "Mazouna", "Djidiouia"] },
  { code: "49", name: "Timimoun", ar: "تيميمون", communes: ["Timimoun", "Charouine", "Aougrout"] },
  { code: "50", name: "Bordj Badji Mokhtar", ar: "برج باجي مختار", communes: ["Bordj Badji Mokhtar", "Timiaouine"] },
  { code: "51", name: "Ouled Djellal", ar: "أولاد جلال", communes: ["Ouled Djellal", "Sidi Khaled", "Doucen"] },
  { code: "52", name: "Béni Abbès", ar: "بني عباس", communes: ["Béni Abbès", "Kerzaz", "El Ouata"] },
  { code: "53", name: "In Salah", ar: "عين صالح", communes: ["In Salah", "Foggaret Ezzaouia", "In Ghar"] },
  { code: "54", name: "In Guezzam", ar: "عين قزام", communes: ["In Guezzam", "Tin Zaouatine"] },
  { code: "55", name: "Touggourt", ar: "تقرت", communes: ["Touggourt", "Temacine", "Megarine", "Taibet"] },
  { code: "56", name: "Djanet", ar: "جانت", communes: ["Djanet", "Bordj El Haouas"] },
  { code: "57", name: "El M'Ghair", ar: "المغير", communes: ["El M'Ghair", "Djamaa", "Sidi Amrane"] },
  { code: "58", name: "El Meniaa", ar: "المنيعة", communes: ["El Meniaa", "Hassi Gara", "Hassi Fehal"] },
];

export function findWilaya(name: string): Wilaya | undefined {
  return WILAYAS.find((w) => w.name === name || w.code === name);
}
