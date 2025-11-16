"use server";

export type SentenceActionState = {
  sentences?: string[];
  error?: string;
  word?: string;
};

export async function getSentencesOptions(
  prevState: SentenceActionState,
  formData: FormData
): Promise<SentenceActionState> {
  const word = formData.get("word") as string;

  if (!word) {
    return { error: "Nenhuma palavra fornecida." };
  }

  const API_URL = process.env.NEXT_PUBLIC_API_URL + "/generator/get-sentences-options";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ word }),
    });

    if (!response.ok) throw new Error(`API error: ${response.status}`);

    const data = await response.json();
    return { sentences: data.sentences || [], word };
  } catch (error) {
    console.error("Error fetching sentences:", error);
    return { error: "Falha ao gerar sentenças. Por favor, tente novamente.", word };
  }
}
