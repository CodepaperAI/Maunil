export const site = {
  name: "Maunil Shah",
  legalName: "Maunil (Maunil Bhupendra) Shah",
  title: "Sales Representative",
  brokerage: "HomeLife/Miracle Realty Ltd, Brokerage *",
  phone: "647-686-3069",
  officePhone: "905-454-4000",
  address: "470 Chrysler Dr #20, Brampton, ON",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.maunilyourrealtor.ca",
  homeUrl: "https://www.maunilyourrealtor.ca/",
  contactUrl: "https://www.maunilyourrealtor.ca/node/add/contactSite",
  listingsUrl: "https://www.maunilyourrealtor.ca/buy-homes-for-sale",
  valuationUrl: "https://www.maunilyourrealtor.ca/home-evaluation",
  logoUrl: "https://www.maunilyourrealtor.ca/files/themeManager/16649/theme31/IMG_6582.PNG",
  agentPhotoUrl: "https://www.maunilyourrealtor.ca/files/agent_profile_pics/1777663332.jpg",
  heroUrl: "https://www.maunilyourrealtor.ca/files/flashbanner/415897/elevate-agent.jpg",
  fallbackBlogImageUrl: "https://www.maunilyourrealtor.ca/themes/bannertheme/front_main_image/16649/photo.png"
};

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
