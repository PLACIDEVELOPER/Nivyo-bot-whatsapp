// handlers/common.js
const { sendWhatsAppMessage } = require('../whatsapp');
const { writeNextRow } = require('../sheets');

const userSessions = {};

// ---- shared question text ----
const Q = {
  fullName: "Andika *amazina yawe yose* nk'uko yanditse ku irangamuntu / Enter your *Full Name* as shown on your ID:",
  nationalId: "Andika *nimero y'irangamuntu* yawe (imibare 16) / Enter your *16-digit National ID*:",
  childId: "Andika *nimero y'umwana (Child ID / Citizen Application Number)* / Enter the *child's ID or Citizen Application Number*:",
  citizenAppNumber: "Andika *nimero y'umwana (Citizen Application Number)* / Enter the child's *Citizen Application Number*:",
  billingPhone: "Andika *nimero ya telefoni* izakira kode yo kwishyura (Billing ID) / Enter the *phone number* for the Irembo Billing ID:",
  email: "Andika *email yawe* / Enter your *email address*:",
  motherName: "Andika *amazina ya nyina* / Enter the *mother's full name*:",
  fatherName: "Andika *amazina ya se* / Enter the *father's full name*:",
  witness1Name: "Andika *amazina y'umutangabuhamya wa mbere* / Enter the *first witness/declarant full name*:",
  witness2Name: "Andika *amazina y'umutangabuhamya wa kabiri* / Enter the *second witness/declarant full name*:",
  spouseName: "Andika *amazina y'uwo mwashakanye* / Enter your *spouse's full name*:",
  spouseId: "Andika *nimero y'irangamuntu cyangwa pasiporo y'uwo mwashakanye* / Enter your *spouse's National ID or Passport number*:",
  marriageDistrict: "Andika *Akarere mwashyingiwe* / Enter the *District where your marriage was registered* (e.g., Gasabo):",
  marriageSector: "Andika *Umurenge mwashyingiwe* / Enter the *Sector where your marriage was registered* (e.g., Remera):",
  marriageCountry: "Andika *igihugu muzashyingirirwamo* / Enter the *country where you will marry* (e.g., Rwanda):",
  marriageDate: "Andika *itariki y'ubukwe* (YYYY-MM-DD). Ugomba kuba iminsi 23 uhereye uyu munsi / Enter the *marriage date* (YYYY-MM-DD). Must be at least 23 days from today:",
  wifeIdType: "Hitamo *ubwoko bw'icyangombwa cy'umugore* / Select the *wife's ID type* (National ID / Passport / Refugee ID):",
  wifeIdNumber: "Andika *nimero y'icyangombwa cy'umugore* / Enter the *wife's ID number*:",
  wifeCountry: "Andika *igihugu cy'umugore* / Enter the *wife's country*:",
  wifeProvince: "Andika *Intara y'umugore* / Enter the *wife's Province* (e.g., Kigali):",
  wifeDistrict: "Andika *Akarere k'umugore* / Enter the *wife's District* (e.g., Gasabo):",
  wifeSector: "Andika *Umurenge w'umugore* / Enter the *wife's Sector* (e.g., Remera):",
  wifeCell: "Andika *Akagari k'umugore* / Enter the *wife's Cell*:",
  wifeVillage: "Andika *Isibo y'umugore* / Enter the *wife's Village (Isibo)*:",
  wifeProfession: "Andika *umwuga w'umugore* / Enter the *wife's profession*:",
  wifeJob: "Andika *akazi umugore akora* / Enter the *wife's job*:",
  wifePhone: "Andika *nimero ya telefoni y'umugore* (Rwanda) / Enter the *wife's phone number*:",
  wifeEmail: "Andika *imeyili y'umugore* / Enter the *wife's email*:",
  husbandIdType: "Hitamo *ubwoko bw'icyangombwa cy'umugabo* / Select the *husband's ID type* (National ID / Passport / Refugee ID):",
  husbandIdNumber: "Andika *nimero y'icyangombwa cy'umugabo* / Enter the *husband's ID number*:",
  husbandCountry: "Andika *igihugu cy'umugabo* / Enter the *husband's country*:",
  husbandProvince: "Andika *Intara y'umugabo* / Enter the *husband's Province* (e.g., Kigali):",
  husbandDistrict: "Andika *Akarere k'umugabo* / Enter the *husband's District* (e.g., Gasabo):",
  husbandSector: "Andika *Umurenge w'umugabo* / Enter the *husband's Sector* (e.g., Remera):",
  husbandCell: "Andika *Akagari k'umugabo* / Enter the *husband's Cell*:",
  husbandVillage: "Andika *Isibo y'umugabo* / Enter the *husband's Village (Isibo)*:",
  husbandProfession: "Andika *umwuga w'umugabo* / Enter the *husband's profession*:",
  husbandJob: "Andika *akazi umugabo akora* / Enter the *husband's job*:",
  husbandPhone: "Andika *nimero ya telefoni y'umugabo* (Rwanda) / Enter the *husband's phone number*:",
  husbandEmail: "Andika *imeyili y'umugabo* / Enter the *husband's email*:"
};
