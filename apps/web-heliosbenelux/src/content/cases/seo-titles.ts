import type { L2 } from "../case-types";

/**
 * Short search titles for the case pages (title tag, Open Graph, X), so results do not cut them off.
 * At most 44 characters each: with " | Helios Benelux" the full title stays near 60. The page itself
 * keeps the full, descriptive case title as its H1.
 */
export const caseSeoTitles: Record<string, L2<string>> = {
  "web-based-email-service": { nl: "SaaS-webmail voor 6 miljoen gebruikers", en: "SaaS webmail for 6 million users" },
  "cloud-based-solution-for-staff-augmentation-process": { nl: "Detacheringssoftware naar multi-tenant SaaS", en: "Staffing software moved to multi-tenant SaaS" },
  "smart-bike-renting-system": { nl: "Platform voor online fietsverhuur, Amsterdam", en: "Online bike rental platform, Amsterdam" },
  "patient-identificatie-en-data-management-via-gebruik-van-blockchain": { nl: "Patiëntdata veilig delen met blockchain", en: "Secure patient data sharing on blockchain" },
  "data-visualisation-using-powerbi": { nl: "Power BI-dashboards voor liftonderhoud", en: "Power BI dashboards for lift maintenance" },
  "iot-ai-based-software-for-cnc-machines": { nl: "IoT- en AI-software voor CNC-machines", en: "IoT and AI software for CNC machines" },
  "iot-based-health-telemonitoring-application": { nl: "IoT-telemonitoring-app voor chronisch zieken", en: "IoT telemonitoring app for chronic patients" },
  "iot-enabled-concrete-temperature-strength-measurement-software": { nl: "IoT-meting van betontemperatuur en -sterkte", en: "IoT concrete strength monitoring" },
  "platform-for-gdpr-compliance-integration": { nl: "AVG-complianceplatform voor bedrijven", en: "GDPR compliance platform for businesses" },
  "e-commerce-magento": { nl: "Magento-webshops en migratie naar Magento 2", en: "Magento web shops and Magento 2 migration" },
  "telematics-fleet-management": { nl: "Fleetmanagement-apps en AI-rijscores", en: "Fleet management apps and AI driver scores" },
  "ai-blockchain-based-platform-for-empowering-football-transfers": { nl: "Blockchain en AI voor voetbaltransfers", en: "Blockchain and AI for football transfers" },
  "ai-driven-car-recognition-system": { nl: "AI-herkenning van auto’s op foto’s", en: "AI car recognition from photos" },
  "an-online-platform-for-car-insurance": { nl: "SaaS-platform voor autoverzekeringen", en: "SaaS platform for car insurance" },
  "cloud-based-erp-solution-for-child-care-centers": { nl: "Cloud-ERP en apps voor kinderopvang", en: "Cloud ERP and apps for childcare centres" },
  "e-commerce-platform-for-local-artisans": { nl: "Marktplaats en apps voor lokale makers", en: "Marketplace and apps for local artisans" },
  "e-learning-platform": { nl: "E-learningplatform met certificering", en: "E-learning platform with certification" },
  "optimization-of-vending-machine-management-software": { nl: "Verkoopautomaatbeheer naar de cloud", en: "Vending machine software moved to the cloud" },
  "platform-for-finding-doctors-appointment-scheduling": { nl: "Artsen vinden en online afspraken maken", en: "Find a doctor and book appointments online" },
  "application-for-medical-emergency-help": { nl: "Noodhulp-app die familie direct waarschuwt", en: "Emergency app that alerts family instantly" },
  "e-commerce-platform-customization": { nl: "3D-productconfigurator en e-commerceplatform", en: "3D product configurator and e-commerce" },
  "ethereum-based-solution-for-luxury-watches": { nl: "Ethereum-register voor luxehorloges", en: "Ethereum registry for luxury watches" },
  "iot-based-lock-access-system": { nl: "Smartphone als sleutel: IoT-toegang via BLE", en: "Smartphone as key: IoT access with BLE" },
  "mobile-application-for-taxi-booking": { nl: "White-label taxi-app voor iOS en Android", en: "White-label taxi app for iOS and Android" },
  "mobile-prepaid-card-processing-system": { nl: "Prepaidkaart-app voor een Europese fintech", en: "Prepaid card app for a European fintech" },
};
