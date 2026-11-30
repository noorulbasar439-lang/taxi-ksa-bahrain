/* CENTRAL VIDEO CONFIG. 1) Upload videos to Cloudinary 2) set CLOUD_NAME 3) replace every "REPLACE_..." with your video public ID (no .mp4).
   All REPLACE_ values are PLACEHOLDERS, not working URLs. Until replaced, cards show a gold/black fallback. */
const CLOUD_NAME="ihusl4or";
const SITE={whatsapp:"966599502847",phone:"+966 59 950 2847",generalMsg:"Hello, I would like to book a transfer."}; // verified on taxiksaandbahrain.com
const TRANSFORM="q_auto,f_auto,w_1280"; // Cloudinary delivery optimisation
const ID=n=>"REPLACE_"+n;

const VIDEOS = {
  hero: "saudi-transfers_cwcgnx",
  route: "saudi-to-bahrain_wqarlb",

  services: {
    saudiTransfer: "saudi-transfers_cwcgnx",
    bahrainTransfer: "bahrain-transfers_qhjwki",
    saudiToBahrain: "saudi-to-bahrain_wqarlb",
    bahrainToSaudi: "bahrain-to-saudia_rdyfdo",
    airportTransfer: "airport-transfers_dcnvuo",
    privateChauffeur: "private-chauffeur_s5uyco",
    corporateTransfer: "corporate-transfers_dgngw9",
    cityTours: "luxury-city-tours_ezvgzv"
  },

  fleet: {
    gmcYukon: "gmc_yukon_zj5gpp",
    gmcYukonXL: "gmc_yukon_xl_vgfewg",
    fordExpedition: "ford_expedition_e1vs3k",
    suburban: "suburban_plxnyj",
    tahoe: "tahoe_wwkopf",
    fortuner: "fortuner_psliyv"
  },

  destinations: {
    manama: "bahrain-transfers_qhjwki",
    doha: "doha_ohr47v",
    dubai: "dubai_pqjw8a",
    kuwait: "kuwait_diulyf",
    riyadh: "riyadh_ppkif5"
  },

  pageHeroes: {
    about: "luxury-city-tours_ezvgzv",
    services: "saudi-transfers_cwcgnx",
    fleet: "saudi-to-bahrain_wqarlb",
    destinations: "airport-transfers_dcnvuo",
    contact: "private-chauffeur_s5uyco",
    booking: "bahrain-to-saudia_rdyfdo"
  }
};
function videoUrl(key){
  const v=key.split(".").reduce(
    (o,k)=>o&&o[k],
    key in VIDEOS.pageHeroes
      ? {[key]:VIDEOS.pageHeroes[key]}
      : VIDEOS
  );

  if(typeof v!=="string" || CLOUD_NAME==="YOUR_CLOUD_NAME") return null;

  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${TRANSFORM}/${v}.mp4`;
}
