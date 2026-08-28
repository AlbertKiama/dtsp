// Centralized contact information - single source of truth
export const COMPANY_CONTACTS = {
  phones: [
    { number: "+254718316311", label: "Main Line", whatsapp: "254718316311" },
    { number: "+254723379020", label: "Alternative", whatsapp: "254723379020" }
  ],
  email: "info@dtsp.co.ke",
  address: "Nairobi, Kenya"
};

// Primary contacts for quick access
export const PRIMARY_PHONE = COMPANY_CONTACTS.phones[0].number;
export const PRIMARY_WHATSAPP = COMPANY_CONTACTS.phones[0].whatsapp;
export const COMPANY_EMAIL = COMPANY_CONTACTS.email;
