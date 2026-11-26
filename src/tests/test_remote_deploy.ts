async function testRemote() {
  console.log("1. Probando /api/google/status...");
  try {
    const statusRes = await fetch("https://deno-homero.jasmina-y2.deno.net/api/google/status");
    console.log("Status /google/status:", statusRes.status);
    console.log("Body:", await statusRes.text());
  } catch (e: any) {
    console.error("Error /google/status:", e.message);
  }

  console.log("\n2. Probando /api/ia/gemini-voz...");
  try {
    const res = await fetch("https://deno-homero.jasmina-y2.deno.net/api/ia/gemini-voz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        HISTORIA: [
          { personaje: "Aoede", texto: "Hola, esto es una prueba." }
        ]
      })
    });
    console.log("Status /api/ia/gemini-voz:", res.status);
    console.log("Body:", await res.text());
  } catch (e: any) {
    console.error("Error /api/ia/gemini-voz:", e.message);
  }
}

testRemote();
