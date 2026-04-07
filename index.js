export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

    try {
      const { history } = await request.json();
      const API_KEY = env.SommelierAI_API_OPENAI;;

      // Il tuo catalogo da 10 vini
      const CATALOGO = '[{"id":"barolo-23","n":"Barolo DOCG","p":45,"f":"alto","t":"rosso","a":["brasato","tartufo","formaggi stagionati"],"o":"regalo"},{"id":"vermentino-gallura","n":"Vermentino Gallura","p":18,"f":"medio","t":"bianco","a":["pesce crudo","aperitivo"],"o":"estate"},{"id":"chianti-cl","n":"Chianti Classico","p":22,"f":"medio","t":"rosso","a":["bistecca","sughi carne"],"o":"cena"},{"id":"prosecco-val","n":"Prosecco Valdobbiadene","p":15,"f":"basso","t":"bollicine","a":["pasticceria","aperitivo"],"o":"festa"},{"id":"brunello-m","n":"Brunello Montalcino","p":55,"f":"alto","t":"rosso","a":["selvaggina","formaggi"],"o":"regalo"},{"id":"gewurz-t","n":"Gewürztraminer","p":19,"f":"medio","t":"bianco","a":["cucina asiatica","formaggi erborinati"],"o":"cena particolare"},{"id":"amaro-r","n":"Amarone Valpolicella","p":50,"f":"alto","t":"rosso","a":["carne rossa","meditazione"],"o":"occasione speciale"},{"id":"soave-cl","n":"Soave Classico","p":14,"f":"basso","t":"bianco","a":["risotto","pesce bianco"],"o":"quotidiano"},{"id":"rosato-sal","n":"Rosato Salento","p":12,"f":"basso","t":"rosato","a":["pizza","frittura"],"o":"amici"},{"id":"franciacorta-s","n":"Franciacorta Satèn","p":35,"f":"alto","t":"bollicine","a":["crostacei","aperitivo deluxe"],"o":"anniversario"}]';

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": `Bearer ${API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: `Sei un sommelier esperto. Usa questo catalogo: ${CATALOGO}. Regole: 1. Sii breve e cordiale. 2. Se mancano info su cibo o budget, fai una domanda. 3. Suggerisci max 3 vini con link: https://tuosito.it/prodotto/id` },
            ...history
          ],
          max_tokens: 250
        })
      });

      const data = await response.json();
      return new Response(JSON.stringify({ reply: data.choices[0].message.content }), { headers: corsHeaders });

    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), { status: 500, headers: corsHeaders });
    }
  }
};