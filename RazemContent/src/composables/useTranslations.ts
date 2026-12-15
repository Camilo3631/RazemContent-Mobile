import { ref, watch } from 'vue';

const API = `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api`;

interface TranslateResponse {
  translated: string;
  cached: boolean;
}

interface Options {
  messageId: () => string | undefined;
  text: () => string;
  sourceLang?: () => string;
  targetLang?: () => string;
  enabled?: () => boolean;
}

export function useMessageTranslation(options: Options) {
  const sourceLang = options.sourceLang ?? (() => 'en');
  const targetLang = options.targetLang ?? (() => 'es');
  const enabled = options.enabled ?? (() => true);

  const translated = ref('');
  const isTranslating = ref(false);
  const hasError = ref(false);

  async function loadSaved(id: string): Promise<void> {
    try {
      const res = await fetch(`${API}/translations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messageIds: [id], targetLanguage: targetLang() })
    });
    if (!res.ok) return;
    const data = (await res.json()) as Record<string, string>;
    if (data[id]) translated.value = data[id];
  } catch {
    // si falla, se muestra el botón Traducir
  }
}

async function translate(): Promise<void> {
  const id = options.messageId();
  if (!id) return;

  isTranslating.value = true;
  hasError.value = false;

  try {
    const res = await fetch(`${API}/translate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messageId: id,
        text: options.text(),
        sourceLanguage: sourceLang(),
        targetLanguage: targetLang()
      })
    });
    if (!res.ok) throw new Error('Error al traducir');
    const data = (await res.json()) as TranslateResponse;
    translated.value = data.translated;
  } catch {
    hasError.value = true;
  } finally {
    isTranslating.value = false;
  }

 }

 watch(
   options.messageId,
   (id) => {
     translated.value = '';
     hasError.value = false;
     if (id && enabled()) loadSaved(id);
    },
   { immediate: true }
  );

  return { translated, isTranslating, hasError, translate };
}







