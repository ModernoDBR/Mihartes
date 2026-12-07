/* =====================================================================
   MIH ARTES • CLIENTE SUPABASE DO SITE PÚBLICO
   Integração direta front-end (Catálogo, Coleções, PIX, Pedidos e Chat)
===================================================================== */
(function (global) {
  const SUPABASE_URL = 'https://sdtlyjgcpexfrvjpcfzv.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_zG794dTBpX6CbfqnrMyqBg_oEOZB48e';

  let client = null;
  function getClient() {
    if (!client && global.supabase && typeof global.supabase.createClient === 'function') {
      client = global.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: false,
          autoRefreshToken: false
        }
      });
    }
    return client;
  }

  async function fetchAtelierState() {
    const sb = getClient();
    if (!sb) return null;

    const [settingsRes, colsRes, artsRes] = await Promise.all([
      sb.from('atelier_settings').select('pix_key, featured_artwork_id, updated_at').eq('id', 1).maybeSingle(),
      sb.from('collections').select('id, name, slug, sort_order').order('sort_order', { ascending: true }),
      sb.from('artworks').select('id, title, collection, price, dimensions, technique, status, image, images, video, featured, description, sort_order').eq('status', 'Disponível').order('sort_order', { ascending: true })
    ]);

    return {
      settings: settingsRes.error ? null : settingsRes.data,
      collections: colsRes.error ? null : colsRes.data,
      artworks: artsRes.error ? null : artsRes.data
    };
  }

  function subscribePublicCatalog(onChange) {
    const sb = getClient();
    if (!sb || typeof onChange !== 'function') return null;

    const channel = sb
      .channel('mih-artes-public-catalog')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'artworks' }, () => onChange('artworks'))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'collections' }, () => onChange('collections'))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'atelier_settings' }, () => onChange('atelier_settings'))
      .subscribe();

    return channel;
  }

  async function createOrder(orderPayload, initialMessages) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase client indisponível');

    const { data, error } = await sb.rpc('create_public_order', {
      p_order: orderPayload,
      p_initial_messages: initialMessages || []
    });

    if (error) throw error;
    return data;
  }

  async function fetchClientOrders(tokenPairs) {
    const sb = getClient();
    if (!sb || !Array.isArray(tokenPairs) || tokenPairs.length === 0) {
      return { orders: [], messages_by_order: {} };
    }

    const { data, error } = await sb.rpc('get_public_orders_by_tokens', {
      p_tokens: tokenPairs
    });

    if (error) throw error;
    return data || { orders: [], messages_by_order: {} };
  }

  async function sendOrderMessage(orderId, clientToken, text, timeLabel) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase client indisponível');

    const { data, error } = await sb.rpc('send_public_order_message', {
      p_order_id: Number(orderId),
      p_client_token: clientToken,
      p_text: text,
      p_attachment_url: null,
      p_time_label: timeLabel || 'Agora'
    });

    if (error) throw error;
    return data;
  }

  global.MihSupabaseSite = {
    url: SUPABASE_URL,
    getClient,
    fetchAtelierState,
    subscribePublicCatalog,
    createOrder,
    fetchClientOrders,
    sendOrderMessage
  };
})(window);
