export const CONTACT = {
  // Primele două apar în antet (cerute de școală pe pagina principală).
  telefoane: ["022-51-82-43", "022-58-02-26", "022-51-40-30", "022-51-41-47"],
  email: "ip.scoalaprofesionala.nr6@gmail.com",
  facebook: "https://www.facebook.com/sp6.md",
  instagram: "https://www.instagram.com/ipscoalaprofesionalanr6/",
  eAdmitere: "https://eadmitere.sime.md",
};

export const FILIALE = [
  {
    nume: "Filiala Buiucani",
    adresa: "str. Alba Iulia 75/7, mun. Chișinău",
    detalii: "Sediul administrației și al comisiei de admitere",
    poza: "/img/cladire_buiucani.jpg",
    harta:
      "https://www.google.com/maps/place/%C8%98coala+Profesional%C4%83+nr.+6/@47.0357019,28.7650433,17z/data=!3m1!4b1!4m6!3m5!1s0x40cbd602beaa8c43:0xf1dbfc8c00b6cae7!8m2!3d47.0356983!4d28.7676182!16s%2Fg%2F12ll6lv7d",
  },
  {
    nume: "Filiala Centru",
    adresa: "str. Alexandru cel Bun 111, mun. Chișinău",
    detalii: "Ateliere și săli de studii",
    poza: "/img/cladire_centru.jpg",
    harta:
      "https://www.google.com/maps/place/%C8%98coala+profesional%C4%83+nr.+6/@47.0307995,28.8289701,17z/data=!3m1!4b1!4m6!3m5!1s0x40c97d952f5ff27b:0x3adf40cfebac18e7!8m2!3d47.0307959!4d28.831545!16s%2Fg%2F11tfvm0wgx",
  },
];

export type Meserie = { nume: string; desc: string; durata: string; img?: string };

export const MESERII_3_ANI: Meserie[] = [
  { nume: "Electrician-electronist auto – Mecanic auto", desc: "Diagnoză și reparație a sistemelor electrice, electronice și mecanice ale automobilului.", durata: "3 ani", img: "/img/m_auto.jpg" },
  { nume: "Operator suport tehnic al calculatoarelor – Operator introducere, validare și prelucrare date", desc: "Instalare și întreținere calculatoare și rețele, introducerea și securitatea datelor.", durata: "3 ani", img: "/img/m_calc.jpg" },
  { nume: "Tipograf print digital și offset – Broșator", desc: "Tipar digital și offset, finisarea și legătoria cărților și revistelor.", durata: "3 ani", img: "/img/m_print.jpg" },
  { nume: "Electrogazosudor-montator – Tăietor cu gaze", desc: "Sudare MIG/MAG, TIG și cu electrod învelit, tăiere cu gaze și plasmă.", durata: "3 ani" },
  { nume: "Electromontator utilaje electrice – Lăcătuș-electrician", desc: "Montarea, întreținerea și repararea utilajelor și instalațiilor electrice.", durata: "3 ani" },
];

export const MESERII_2_ANI: Meserie[] = [
  { nume: "Operator pentru suportul tehnic al calculatoarelor", desc: "Configurarea calculatoarelor și rețelelor, asistență pentru utilizatori.", durata: "2 ani" },
  { nume: "Mecanic auto", desc: "Întreținerea și repararea motorului, frânelor, direcției și transmisiei.", durata: "2 ani" },
  { nume: "Electromontator sisteme de pază și semnalizarea incendiilor", desc: "Instalarea senzorilor, alarmelor, camerelor și sistemelor de acces.", durata: "2 ani" },
  { nume: "Tipograf print digital și offset", desc: "Pregătirea și tipărirea lucrărilor pe echipamente digitale și offset.", durata: "2 ani" },
  { nume: "Operator în sistemul editorial computerizat", desc: "Machetarea și pregătirea pentru tipar a edițiilor poligrafice.", durata: "2 ani" },
  { nume: "Broșator", desc: "Fălțuirea, coaserea și legarea cărților, finisarea produselor tipărite.", durata: "2 ani" },
  { nume: "Tipăritor tipar plan", desc: "Pregătirea mașinilor de tipar, a cernelurilor și realizarea tiparului.", durata: "2 ani" },
];

export const MESERII_DUAL = [
  "Mecanic auto",
  "Electromontator sisteme de pază și semnalizare",
  "Operator utilaje poligrafice",
  "Lăcătuș-mecanic aparate radioelectronice",
];

export const MESERII_ACASA: Meserie[] = [
  { nume: "Operator pentru suportul tehnic al calculatoarelor", desc: "", durata: "2 sau 3 ani", img: "/img/m_calc.jpg" },
  { nume: "Operator introducere, validare și prelucrare date", desc: "", durata: "2 sau 3 ani", img: "/img/m_date.jpg" },
  { nume: "Electrician-electronist auto – mecanic auto", desc: "", durata: "3 ani", img: "/img/m_auto.jpg" },
  { nume: "Tipograf print digital și offset", desc: "", durata: "2 ani", img: "/img/m_print.jpg" },
];

export type Stire = { cat: string; data: string; titlu: string; img?: string };

export const STIRI: Stire[] = [
  { cat: "Admitere", data: "22 iulie 2026", titlu: "Admiterea 2026–2027 la Școala Profesională nr. 6 din Chișinău", img: "/img/n_admitere.jpg" },
  { cat: "Proiecte", data: "15 martie 2026", titlu: "Deschiderea PowerUp Zone – locul unde elevii creează schimbarea", img: "/img/n_powerup.jpg" },
  { cat: "Proiecte", data: "3 martie 2026", titlu: "Lansarea proiectului WBL-Quality MD la Frankfurt (Oder)", img: "/img/n_wbl.jpg" },
  { cat: "Evenimente", data: "23 februarie 2026", titlu: "Matematica – de la teorie la viața reală", img: "/img/n_mate.jpg" },
  { cat: "Evenimente", data: "9 februarie 2026", titlu: "6 februarie – Ziua Internațională a Siguranței pe Internet" },
  { cat: "Evenimente", data: "29 ianuarie 2026", titlu: "27 ianuarie – Ziua Internațională de Comemorare a Victimelor Holocaustului" },
  { cat: "Proiecte", data: "15 august 2025", titlu: "Inaugurarea Clasei EduLIFE la Școala Profesională nr. 6", img: "/img/n_edulife.jpg" },
  { cat: "Admitere", data: "1 august 2025", titlu: "Admiterea continuă la Școala Profesională nr. 6 din Chișinău" },
  { cat: "Posturi vacante", data: "[data anunțului]", titlu: "Post vacant: maistru-instructor, profesor discipline de specialitate" },
  { cat: "Anunțuri", data: "28 iulie 2025", titlu: "Anunț concurs pentru ocuparea funcției de director al Școlii Profesionale nr. 6" },
];

export const NUME_OFICIAL = "IP Școala Profesională nr. 6 din Chișinău";

export const POSTURI_VACANTE = [
  {
    data: "[data anunțului]",
    titlu: "Maistru-instructor, profesor discipline de specialitate",
    text: "Meseriile: electrician-electronist auto, mecanic auto, electrogazosudor-montator, electromontator utilaje electrice, electromontator sisteme de pază, montator dispozitive radioelectronice. Cerințe: studii medii de specialitate sau superioare în domeniu, de preferat minim 1 an de experiență, cunoașterea limbii de stat.",
  },
];

export const DOCUMENTE: [string, string, string][] = [
  ["Acte normative", "Regulamentul-cadru al instituțiilor de învățământ profesional tehnic secundar", "MEC"],
  ["Acte normative", "Regulamentul de organizare și desfășurare a examenului de calificare", "MEC"],
  ["Acte normative", "Regulamentul privind stagiile de practică în învățământul profesional tehnic", "MEC"],
  ["Documente de bază", "Statutul Instituției Publice Școala Profesională nr. 6", "2024"],
  ["Documente de bază", "Planul de dezvoltare strategică 2024–2029", "2024"],
  ["Documente de bază", "Planul anual de activitate 2025–2026 [de încărcat]", "2025"],
  ["Documente de bază", "Certificate de evaluare externă ANACEC – 8 programe acreditate", "2022"],
  ["Regulamente", "Regulamentul de ordine internă al instituției", "2023"],
  ["Regulamente", "Regulamentul privind organizarea și administrarea paginii web oficiale", "—"],
  ["Regulamente", "Regulamentul Secției didactice", "—"],
  ["Regulamente", "Regulamentul Consiliului profesoral", "—"],
  ["Regulamente", "Regulamentul Consiliului de administrație", "—"],
  ["Regulamente", "Regulamentul de funcționare a căminului", "2020"],
  ["Regulamente", "Regulamentul Comisiei de prevenire a absenteismului și abandonului școlar", "2020"],
  ["Regulamente", "Regulament intern privind stagiile de practică în producție", "—"],
  ["Regulamente", "Strategia de promovare a climatului organizațional pozitiv", "2020"],
  ["Rapoarte financiare", "Raport de finanțare 2025 [de încărcat]", "2025"],
  ["Rapoarte financiare", "Raport de finanțare 2023", "2023"],
  ["Rapoarte financiare", "Raport de finanțare 2022", "2022"],
  ["Rapoarte financiare", "Informație privind veniturile și cheltuielile 2022", "2022"],
  ["Rapoarte financiare", "Raport despre realizarea planului anticorupție 2021–2022", "2022"],
  ["Achiziții publice", "Dare de seamă privind achizițiile de mică valoare 2023", "2023"],
  ["Achiziții publice", "Dare de seamă privind achizițiile de mică valoare 2022", "2022"],
  ["Achiziții publice", "Raport anual privind realizarea achizițiilor publice 2021", "2021"],
  ["Control intern managerial", "Ordin CIM 2024–2025", "2024"],
  ["Control intern managerial", "Plan de acțiuni CIM 2024–2025", "2024"],
  ["Control intern managerial", "Declarația de răspundere managerială", "—"],
  ["Calitate (CEIAC)", "Manualul calității", "—"],
  ["Calitate (CEIAC)", "Regulamentul Comisiei pentru Evaluarea Internă și Asigurarea Calității", "2021"],
  ["Calitate (CEIAC)", "Ordin privind componența membrilor CEIAC", "—"],
  ["Calitate (CEIAC)", "Proceduri operaționale P.0.3 – P.0.10", "—"],
  ["Calitate (CEIAC)", "Chestionare: cadre didactice, părinți, agenți economici", "—"],
  ["Examene de calificare", "Rapoarte privind rezultatele examenului de calificare 2023–2024", "2024"],
  ["Examene de calificare", "Rapoarte privind rezultatele examenului de calificare 2022–2023", "2023"],
  ["Examene de calificare", "Rapoarte privind rezultatele examenului de calificare 2021–2022", "2022"],
];
