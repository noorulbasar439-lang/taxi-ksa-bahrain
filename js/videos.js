/* CENTRAL VIDEO CONFIG. 1) Upload videos to Cloudinary 2) set CLOUD_NAME 3) replace every "REPLACE_..." with your video public ID (no .mp4).
   All REPLACE_ values are PLACEHOLDERS, not working URLs. Until replaced, cards show a gold/black fallback. */
const CLOUD_NAME="YOUR_CLOUD_NAME";
const SITE={whatsapp:"966599502847",phone:"+966 59 950 2847",generalMsg:"Hello, I would like to book a transfer."}; // verified on taxiksaandbahrain.com
const TRANSFORM="q_auto,f_auto,w_1280"; // Cloudinary delivery optimisation
const ID=n=>"REPLACE_"+n;
const VIDEOS={hero:ID("hero"),route:ID("route"),
services:{saudiTransfer:ID("saudi_transfer"),bahrainTransfer:ID("bahrain_transfer"),saudiToBahrain:ID("saudi_to_bahrain"),bahrainToSaudi:ID("bahrain_to_saudi"),airportTransfer:ID("airport_transfer"),privateChauffeur:ID("private_chauffeur"),corporateTransfer:ID("corporate_transfer"),cityTours:ID("city_tours")},
fleet:{gmcYukon:ID("gmc_yukon"),gmcYukonXL:ID("gmc_yukon_xl"),fordExpedition:ID("ford_expedition"),suburban:ID("suburban"),tahoe:ID("tahoe"),fortuner:ID("fortuner")},
destinations:{manama:ID("manama"),doha:ID("doha"),dubai:ID("dubai"),kuwait:ID("kuwait"),riyadh:ID("riyadh")},
pageHeroes:{about:ID("about_hero"),services:ID("services_hero"),fleet:ID("fleet_hero"),destinations:ID("destinations_hero"),contact:ID("contact_hero"),booking:ID("booking_hero")}};
function videoUrl(key){const v=key.split(".").reduce((o,k)=>o&&o[k],key in VIDEOS.pageHeroes?{[key]:VIDEOS.pageHeroes[key]}:VIDEOS);
 if(typeof v!=="string"||CLOUD_NAME==="YOUR_CLOUD_NAME")return null;return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${TRANSFORM}/${v}.mp4`}
