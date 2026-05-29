// Meta-AI Smart Local Assistant (Oromo)
// Koodii (API Key) tokko malee kan hojjetu

export const getSmartResponse = (input: string) => {
  const query = input.toLowerCase();

  // Basic Oromo Greetings
  if (query.includes("akkam") || query.includes("selam") || query.includes("nagaan")) {
    return "Nagaa dha, akkam jirtu? Ani Meta-AI gargaaraa keessani. Maal isiniif gargaaruu danda'a?";
  }

  // App Related Questions
  if (query.includes("app") || query.includes("meta-media") || query.includes("hojjechuu")) {
    return "Meta-Media appii wal qunnamtii (viidiyoo, sagalee, fi ergaa) ittiin waliif ergannu dha. Biyyoota hundatti ni hojjeta.";
  }

  // Help/Support
  if (query.includes("gargaarsa") || query.includes("help") || query.includes("maal hojjeta")) {
    return "Ani gaaffii keessaniif deebii kennuu, appii kana akkamitti akka fayyadamtan isin gargaaruu, fi odeeffannoo biroo isiniif kennuuf qophaa'aa dha.";
  }

  // Identity
  if (query.includes("eenyu") || query.includes("maqaan") || query.includes("ai")) {
    return "Maqaan koo Meta-AI dha. Gargaaraa AI appii Meta-Media ti.";
  }

  // Technology/Future
  if (query.includes("viidiyoo") || query.includes("bilbila")) {
    return "Viidiyoo fi sagaleen wal qunnamuudhaaf mallattoo bilbilaa ykn viidiyoo gubbaa jiru sana cuqaasaa.";
  }

  // Fallback (General)
  return `Gaaffii keessaniif: "${input}". Ammaaf gargaaraa local fayyadamaa jirra. Gemini API Key sirriin yoo galmeeffame deebii bal'aa siif kenna. Maal dabalataan beekuu barbaaddu?`;
};
