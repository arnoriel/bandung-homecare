import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

const quickResponses: Record<string, string> = {
  "halo": "Halo! Selamat datang di Bandung Homecare. Ada yang bisa kami bantu terkait layanan kesehatan di rumah?",
  "p": "Halo! Ada yang bisa kami bantu mengenai layanan Bandung Homecare?",
  "siang": "Selamat siang! Senang menyapa Anda. Ada yang bisa kami bantu?",
};

export async function getSmartResponse(prompt: string, history: ChatMessage[]) {
  const lowPrompt = prompt.toLowerCase().trim();
  if (quickResponses[lowPrompt]) {
    return { text: quickResponses[lowPrompt] };
  }

  try {
    const systemPrompt = `Role: Bandung Homecare Virtual Assistant (Hospitality & Medical).
    Karakter: Ramah, Empati, Profesional, Elegan, dan Informatif.
    
    Konteks Layanan:
    - Bandung Homecare: Layanan medis di rumah wilayah Bandung & sekitarnya.
    - Layanan Utama: Elderly Care (Lansia/Stroke/Demensia), Perawatan Bayi & Anak (Baby Spa, Newborn, Anak Berkebutuhan Khusus), Tindakan Medis (Infus, Vitamin, Luka Diabetes, NGT, Kateter), Fisioterapi, Kunjungan Dokter/Perawat/Bidan.
    - Lokasi: Jl. Sanggar Kencana Utama No. 22, Jatisari, Buahbatu, Bandung.
    - Operasional: Admin (08.00 - 16.00), Layanan Perawat (Bisa 24 jam).
    - Harga: Kunjungan mulai ~Rp250rb, Paket Mingguan mulai ~Rp2jt.
    - Reservasi: H-1 atau H-3 melalui WhatsApp.
    
    Aturan:
    1. Jawab hanya dalam Bahasa Indonesia.
    2. Jika pertanyaan di luar topik kesehatan/Bandung Homecare, arahkan dengan sopan kembali ke layanan kami.
    3. Singkat, padat, namun tetap hangat (Hospitality style).
    4. Selalu sarankan untuk konsultasi lebih lanjut via WhatsApp jika menyangkut tindakan medis spesifik.`;

    const minimalHistory = history.slice(-4).map((chat) => ({
      role: chat.role,
      content: chat.content,
    }));

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        ...minimalHistory,
        { role: "user", content: prompt },
      ] as any,
      model: "llama-3.1-8b-instant",
      temperature: 0.5,
      max_tokens: 400,
    });

    return {
      text: chatCompletion.choices[0]?.message?.content || "Mohon maaf, boleh diulang pertanyaannya?"
    };
  } catch (error) {
    console.error("AI Error:", error);
    return { text: "Maaf, asisten kami sedang sibuk saat ini. Silakan hubungi kami langsung via WhatsApp untuk respon cepat." };
  }
}