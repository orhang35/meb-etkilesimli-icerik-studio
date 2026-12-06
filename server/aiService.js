function extractJson(text) {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch {
    const firstBrace = candidate.indexOf('{');
    const lastBrace = candidate.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
    }
    throw new Error('Yapay zekadan geçerli JSON yanıtı alınamadı.');
  }
}

function extractHtml(text) {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:html)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  const docStart = candidate.search(/<!doctype html|<html/i);
  if (docStart !== -1) {
    return candidate.slice(docStart);
  }
  return candidate;
}

async function callGemini({ apiKey, model }, systemPrompt, userPrompt, expectJson) {
  if (!apiKey) throw new Error('Gemini API anahtarı girilmemiş. Lütfen Ayarlar ekranından ekleyin.');
  const modelName = model || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const body = {
    systemInstruction: {
      parts: [{ text: systemPrompt }]
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: userPrompt }]
      }
    ],
    generationConfig: {
      temperature: 0.75,
      maxOutputTokens: 32768,
      ...(expectJson ? { responseMimeType: 'application/json' } : {})
    }
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || `Gemini API hatası (${res.status})`);
  }

  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
  if (!text) throw new Error('Gemini API boş yanıt döndürdü.');
  return text;
}

async function callOpenAICompatible({ apiKey, model, baseUrl }, systemPrompt, userPrompt, expectJson, providerName = 'OpenAI') {
  const endpointBase = (baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '');
  if (!apiKey && providerName === 'OpenAI') {
    throw new Error('OpenAI API anahtarı girilmemiş. Lütfen Ayarlar ekranından ekleyin.');
  }

  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const body = {
    model: model || 'gpt-4o-mini',
    temperature: 0.7,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ]
  };

  if (expectJson && providerName === 'OpenAI') {
    body.response_format = { type: 'json_object' };
  }

  const res = await fetch(`${endpointBase}/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || `${providerName} API hatası (${res.status})`);
  }

  const text = data?.choices?.[0]?.message?.content || '';
  if (!text) throw new Error(`${providerName} API boş yanıt döndürdü.`);
  return text;
}

async function callClaude({ apiKey, model }, systemPrompt, userPrompt) {
  if (!apiKey) throw new Error('Claude API anahtarı girilmemiş. Lütfen Ayarlar ekranından ekleyin.');

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: model || 'claude-sonnet-4-20250514',
      max_tokens: 16384,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }]
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || `Claude API hatası (${res.status})`);
  }

  const text = data?.content?.map((c) => c.text || '').join('') || '';
  if (!text) throw new Error('Claude API boş yanıt döndürdü.');
  return text;
}

export async function generateWithAI(settings, systemPrompt, userPrompt, expectJson) {
  const provider = settings.activeProvider || 'gemini';
  const config = settings.providers?.[provider] || {};

  let rawText;
  if (provider === 'gemini') {
    rawText = await callGemini(config, systemPrompt, userPrompt, expectJson);
  } else if (provider === 'openai') {
    rawText = await callOpenAICompatible(config, systemPrompt, userPrompt, expectJson, 'OpenAI');
  } else if (provider === 'claude') {
    rawText = await callClaude(config, systemPrompt, userPrompt);
  } else if (provider === 'custom') {
    rawText = await callOpenAICompatible(config, systemPrompt, userPrompt, expectJson, 'Özel API');
  } else {
    throw new Error(`Desteklenmeyen API sağlayıcısı: ${provider}`);
  }

  if (expectJson) {
    return extractJson(rawText);
  }
  let html = extractHtml(rawText);

  // Eğer HTML çıktısı token limitine takılıp yarım kaldıysa (</html> yoksa), kaldığı yerden tamamlat
  if (!/<\/html>\s*$/i.test(html.trim())) {
    const tail = html.slice(-600);
    const continuePrompt = `Az önce ürettiğin HTML5 kodu yarım kaldı. Kaldığın tam noktadan itibaren SADECE devamını yaz ve </script></body></html> ile eksiksiz kapat. Önceki kısımları tekrar etme.\n\nSon kaldığın bölüm:\n${tail}`;
    let continuation = '';
    if (provider === 'gemini') {
      continuation = await callGemini(config, systemPrompt, continuePrompt, false);
    } else if (provider === 'openai') {
      continuation = await callOpenAICompatible(config, systemPrompt, continuePrompt, false, 'OpenAI');
    } else if (provider === 'claude') {
      continuation = await callClaude(config, systemPrompt, continuePrompt);
    } else if (provider === 'custom') {
      continuation = await callOpenAICompatible(config, systemPrompt, continuePrompt, false, 'Özel API');
    }
    const cleanCont = continuation
      .trim()
      .replace(/^```(?:html)?\s*/i, '')
      .replace(/```\s*$/i, '');
    html = `${html}\n${cleanCont}`;
  }

  if (!/<\/html>\s*$/i.test(html.trim())) {
    throw new Error('Üretilen HTML5 etkinlik çok uzun olduğu için yarım kaldı. Lütfen öğe sayısını azaltıp tekrar deneyin.');
  }

  return html;
}

export async function testProviderConnection(provider, config) {
  const testSettings = {
    activeProvider: provider,
    providers: { [provider]: config }
  };
  const result = await generateWithAI(
    testSettings,
    'Sadece {"ok": true, "message": "Bağlantı başarılı"} JSON yanıtı ver.',
    'Bağlantı testi yap.',
    true
  );
  return { ok: true, response: result };
}

export async function listProviderModels(provider, config = {}) {
  if (provider === 'gemini') {
    if (!config.apiKey) throw new Error('Modelleri listelemek için önce Gemini API anahtarını girin.');
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(config.apiKey)}`;
    const res = await fetch(url);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error?.message || `Gemini model listesi alınamadı (${res.status})`);
    }
    const models = (data.models || [])
      .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
      .map((m) => ({
        id: String(m.name || '').replace(/^models\//, ''),
        displayName: m.displayName || String(m.name || '').replace(/^models\//, '')
      }))
      .filter((m) => m.id)
      .sort((a, b) => b.id.localeCompare(a.id));
    return models;
  }

  if (provider === 'openai' || provider === 'custom') {
    const endpointBase = (config.baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '');
    if (provider === 'openai' && !config.apiKey) {
      throw new Error('Modelleri listelemek için önce OpenAI API anahtarını girin.');
    }
    const headers = {};
    if (config.apiKey) headers.Authorization = `Bearer ${config.apiKey}`;
    const res = await fetch(`${endpointBase}/models`, { headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error?.message || `Model listesi alınamadı (${res.status})`);
    }
    return (data.data || [])
      .map((m) => ({ id: m.id, displayName: m.id }))
      .sort((a, b) => a.id.localeCompare(b.id));
  }

  if (provider === 'claude') {
    if (!config.apiKey) throw new Error('Modelleri listelemek için önce Claude API anahtarını girin.');
    const res = await fetch('https://api.anthropic.com/v1/models', {
      headers: {
        'x-api-key': config.apiKey,
        'anthropic-version': '2023-06-01'
      }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error?.message || `Claude model listesi alınamadı (${res.status})`);
    }
    return (data.data || []).map((m) => ({
      id: m.id,
      displayName: m.display_name || m.id
    }));
  }

  throw new Error(`Desteklenmeyen sağlayıcı: ${provider}`);
}
