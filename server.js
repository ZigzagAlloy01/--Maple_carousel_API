require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { timingSafeEqual } = require('node:crypto');
const { waitUntil } = require('@vercel/functions');

const app = express();
app.use(cors());
app.use(express.json({ limit: '100kb' }));

const ODOO_URL = process.env.ODOO_URL;
const DB = process.env.DB;
const USERNAME = "sistemas@storemaple.com";
const PASSWORD = process.env.PASSWORD;

const MAIN_CAROUSEL_CODES = [
  "IQ4HUB POWER MANAGE PACK",
  "AE-DC2018-D1(WP)",
  "AE-DC5013-F6",
  "AXPROKIT",
  "CSH8C/3MP",
  "DS-2CFSP4/4G/LA",
  "DS-2CV2021G2-IDW(W)",
  "DSK1T320MFWXB/S/DEMO",
  "DS-K1T502DBWX-CQR",
  "AXHOME-KIT-WIFI",
  "DS-K1T8003EF",
  "DS-K1T805MBFWX",
  "DS-KIS203-T",
  "DS-KV6133-ME1",
  "1046832",
  "ML100",
  "SCAM3DB",
  "TAPOC100",
  "WL01"
];

const FEATURED_CODES = [
    "DS-PD201PC10-WB",
    "DS-PA201P-16WB",
    "DS-PD201P10-WB",
    "DS-PD201MC-WB",
    "DS-PKF201-WB",
    "DS-PS201-WB",
    "DS-PWA48-E-WB",
    "DS-PDMCS-EG2-WB(B)",
    "DS-PKF1-WB(B)",
    "DS-PS1-E-WB/R",
    "NEO-ALFA-RF",
    "SD-30W",
    "CBAT45AH",
    "DS-PK201B-WB",
    "DS-PDP15P-EG2-WB(B)",
    "DS-PC201N",
    "DS-PDMC-EG2-WB(B)",
    "DS-PDCM15PF-IR",
    "DS-PK1-E-WB",
    "DS-PS403I-WB",
    "DS-PDMCX-E-WB",
    "DS-PDP18-HM-WB",
    "DS-PK1-LT-WB",
    "DS-PDPC12P-EG2-WB(B)",
    "DS-PD452SMK-WB",
    "PG9939",
    "PG9920",
    "PG9922",
    "PG9901 BATT",
    "PG9938",
    "PG9935",
    "PG9936",
    "PG9911B BATT",
    "PG9312",
    "PGP9914",
    "PG9303",
    "IQP4005",
    "PG9303",
    "PG9303BR",
    "DS-2CD2346G2P-ISU/SL(C)", "DS-2CD2T46G2P-ISU/SL(C)", "DS-2CD2743G2-IZS",
    "DS-2CD3T87G2P-LSU/SL(C)", "DS-2CD6365G1-IVS", "DS-2CD63C5G1-IVS",
    "DS-6901UDI(C)", "DS-7104NI-K1/W/M(C)", "DS-7108NI-K1/W/M(C)",
    "DS-7604NI-Q1/W", "DS-7608NXI-I2/8P/S(E)", "DS-7608NXI-K2/8P(D)",
    "DS-7616NI-M2/16P", "DS-7616NXI-I2/16P/S(E)", "DS-7616NXI-I2/16P/VPRO",
    "DS-7716NI-M4/16P", "DS-7716NXI-I4/16P/S(E)", "DS-7716NXI-I4/16P/VPRO",
    "DS-7716NXI-K4(D)", "DS-7716NXI-K4/16P(D)", "DS-7732NI-M4/16P",
    "DS-7732NXI-I4/16P/VPRO", "DS-7732NXI-K4/16P(E)", "DS-9632NI-M8",
    "DS-TCG406-E(S)", "IDS-2CD7186G2-IZS", "IDS-2CD7A45G2-IZHS",
    "IDS-7608NXI-M2/8P/X", "IDS-7616NXI-M2/16P/X", "IPC-B460HAD-LUF/SL",
    "IPC-B480HAD-LUF/SL", "IPC-T260HAD-LUF/SL", "IPC-T280HAD-LUF/SL",
    "DS-PDP15P-EG2-WB(B)", "DS-PDMC-EG2-WB(B)", "DS-PDMCS-EG2-WB(B)",
    "DS-PS1-E-WB/B", "DS-PS1-E-WB/R", "DS-PDCM15PF-IR",
    "DS-PKF1-WB(B)", "DS-PK1-E-WB", "DS-PS403I-WB",
    "DS-PDMCX-E-WB", "DS-PDP18-HM-WB", "DS-PK1-LT-WB",
    "DS-PDPC12P-EG2-WB(B)", "DS-PD452SMK-WB", "DS-PD201P10-WB",
    "DS-PD201MC-WB", "DS-PKF201-WB", "DS-PS201-WB",
    "DS-PK201B-WB", "DS-PD201PC10-WB", "DS-PC201N"
];

const DO_IT_YOURSELF_CODES = [
  "DS-PD201PC10-WB",
  "DS-PA201P-16WB",
  "DS-PD201P10-WB",
  "DS-PD201MC-WB",
  "DS-PKF201-WB",
  "DS-PS201-WB",
  "DS-PWA48-E-WB",
  "DS-PDMCS-EG2-WB(B)",
  "DS-PKF1-WB(B)",
  "DS-PS1-E-WB/R",
  "NEO-ALFA-RF",
  "SD-30W",
  "CBAT45AH",
  "DS-PK201B-WB",
  "DS-PDP15P-EG2-WB(B)",
  "DS-PC201N",
  "DS-PDMC-EG2-WB(B)",
  "DS-PDCM15PF-IR",
  "DS-PK1-E-WB",
  "DS-PS403I-WB",
  "DS-PDMCX-E-WB",
  "DS-PDP18-HM-WB",
  "DS-PK1-LT-WB",
  "DS-PDPC12P-EG2-WB(B)",
  "DS-PD452SMK-WB",
  "PG9939",
  "PG9920",
  "PG9922",
  "PG9901 BATT",
  "PG9938",
  "PG9935",
  "PG9936",
  "PG9911B BATT",
  "PG9312",
  "PGP9914",
  "PG9303",
  "IQP4005",
  "PG9303",
  "PG9303BR"
];

const MONITORING_SERVICES = [
    "388",
    "4162",
    "4163",
    "4164",
    "4283",
    "4287",
    "4291",
    "4295",
    "4284",
    "4288",
    "4292",
    "4296",
    "4285",
    "4289",
    "4293",
    "4297",
    "4377",
    "4371",
    "4375",
    "4373",
    "4378",
    "4372",
    "4376",
    "4374",
    "4286",
    "4290",
    "4294",
    "4298"
];

const ALARM_DOT_COM_PACKAGES = [
    "IQP4005",
    "IQNS PACK",
    "IQ4HUB PACK",
    "DHI-KTH01",
    "ADC-V730",
    "ADC-V516",
    "ADC-VC827P-MX",
    "ADC-AC-ET25-1",
    "ADC-VDB780B-MX",
    "MX89999",
    "MX89612",
    "TH6320ZW2003",
    "14315",
    "MH54A",
    "46564"
];

const categoryReferenceTree = require('./categoryReferenceTree.json');

function secureCompare(received, expected) {
    if (typeof received !== 'string' || typeof expected !== 'string') {
        return false;
    }

    const receivedBuffer = Buffer.from(received, 'utf8');
    const expectedBuffer = Buffer.from(expected, 'utf8');

    if (receivedBuffer.length !== expectedBuffer.length) {
        return false;
    }

    return timingSafeEqual(receivedBuffer, expectedBuffer);
}

async function sendTelegramAlert(channelId, createdAt) {

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
        throw new Error('Faltan TELEGRAM_BOT_TOKEN o TELEGRAM_CHAT_ID');
    }

    const message = [
        '¡Hay un nuevo visitante en Maple!',
        '',
        'Un visitante inició una conversación en el sitio web.',
        '',
        `Conversación en Odoo: #${channelId}`,
        `Fecha: ${createdAt || 'No disponible'}`,
        '',
        'Entra a Odoo → Live Chat → Sesiones para atenderlo.'
    ].join('\n');

    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, 8000);

    try {

        const response = await fetch(
            `https://api.telegram.org/bot${botToken}/sendMessage`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: message,
                    disable_notification: false
                }),
                signal: controller.signal
            }
        );

        const result = await response.json();

        if (!response.ok || !result.ok) {
            throw new Error(
                result.description || `Telegram HTTP ${response.status}`
            );
        }

        console.log('[TELEGRAM] Notificación enviada', {
            channel_id: channelId,
            message_id: result.result.message_id
        });

    } finally {
        clearTimeout(timeout);
    }
}

app.get('/api/odoo-livechat', (req, res) => {
    return res.status(200).json({
        service: 'odoo-livechat-webhook',
        status: 'online'
    });
});

//node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"

app.post('/api/odoo-livechat', async (req, res) => {
    try {
        const expectedSecret = process.env.ODOO_WEBHOOK_SECRET;
        const receivedSecret = req.query.token;

        if (!expectedSecret) {
            console.error('Falta ODOO_WEBHOOK_SECRET');
            return res.status(500).json({
                ok: false,
                error: 'Server configuration error'
            });
        }

        if (!secureCompare(receivedSecret, expectedSecret)) {
            return res.status(401).json({
                ok: false,
                error: 'Unauthorized'
            });
        }

        const payload = req.body;
        console.log('[ODOO LIVECHAT - EVENTO RECIBIDO]', {
            model: payload?._model,
            action: payload?._action,
            channel_type: payload?.channel_type,
            id: payload?._id ?? payload?.id,
            create_date: payload?.create_date
        });

        if (!payload || typeof payload !== 'object') {
            return res.status(400).json({
                ok: false,
                error: 'Invalid payload'
            });
        }

        if (payload._model !== 'discuss.channel') {
            return res.status(400).json({
                ok: false,
                error: 'Unexpected Odoo model'
            });
        }

        if (payload.channel_type !== 'livechat') {
            return res.status(200).json({
                ok: true,
                ignored: true,
                reason: 'Not a livechat session'
            });
        }

        const channelId = Number(payload._id);

        if (!Number.isInteger(channelId) || channelId <= 0) {
            return res.status(400).json({
                ok: false,
                error: 'Invalid conversation ID'
            });
        }

        console.log(JSON.stringify({
            event: 'odoo_livechat_session_created',
            channel_id: channelId,
            created_at: payload.create_date ?? null
        }));

        const telegramTask = sendTelegramAlert(
            channelId,
            payload.create_date
        ).catch(error => {
            console.error('[TELEGRAM] Error al enviar notificación:', error.message);
        });

        if (process.env.VERCEL === '1') {
            waitUntil(telegramTask);
        } else {
            await telegramTask;
        }

        return res.status(200).json({
            ok: true,
            received: true,
            channel_id: channelId
        });

    } catch (error) {
        console.error('Live Chat webhook error:', error.message);

        return res.status(500).json({
            ok: false,
            error: 'Internal server error'
        });
    }
});

app.get('/api/carruselprincipal', async (req, res) => {
    try {
        const authResponse = await fetch(`${ODOO_URL}/jsonrpc`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jsonrpc: "2.0",
                method: "call",
                params: {
                    service: "common",
                    method: "authenticate",
                    args: [DB, USERNAME, PASSWORD, {}]
                },
                id: 1
            })
        });

        const authData = await authResponse.json();

        if (authData.error) {
            throw new Error(`Odoo Error: ${authData.error.data?.message || authData.error.message}`);
        }

        const uid = authData.result;
        if (!uid) {
            return res.status(401).json({ error: "Autenticación fallida. Verifica que el nombre de tu base de datos en la variable DB sea exacto." });
        }

        const dataResponse = await fetch(`${ODOO_URL}/jsonrpc`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jsonrpc: "2.0",
                method: "call",
                params: {
                    service: "object",
                    method: "execute_kw",
                    args: [
                        DB,
                        uid,
                        PASSWORD,
                        'product.template',
                        'search_read',
                        [[
                            ['default_code', 'in', MAIN_CAROUSEL_CODES],
                            ['website_published', '=', true]
                        ]],
                        {
                            fields: [
                                "id", "name", "default_code", "description_purchase", "website_url", 
                                "description_sale", "list_price", "currency_id", 
                                "image_512"
                            ],
                            context: { bin_size: true }
                        }
                    ]
                },
                id: 2
            })
        });

        const dataJson = await dataResponse.json();

        if (dataJson.error) {
            throw new Error(`Error en consulta: ${dataJson.error.data?.message || dataJson.error.message}`);
        }

        const productosConImagen = dataJson.result.map(producto => ({
            ...producto,
            image_url: `${ODOO_URL}/web/image/product.template/${producto.id}/image_512`
        }));

        res.json(productosConImagen);

    } catch (error) {
        console.error('Error en el servidor API:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/productos', async (req, res) => {
    try {
        const authResponse = await fetch(`${ODOO_URL}/jsonrpc`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jsonrpc: "2.0",
                method: "call",
                params: {
                    service: "common",
                    method: "authenticate",
                    args: [DB, USERNAME, PASSWORD, {}]
                },
                id: 1
            })
        });

        const authData = await authResponse.json();

        if (authData.error) {
            throw new Error(`Odoo Error: ${authData.error.data?.message || authData.error.message}`);
        }

        const uid = authData.result;
        if (!uid) {
            return res.status(401).json({ error: "Autenticación fallida. Verifica que el nombre de tu base de datos en la variable DB sea exacto." });
        }

        const dataResponse = await fetch(`${ODOO_URL}/jsonrpc`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jsonrpc: "2.0",
                method: "call",
                params: {
                    service: "object",
                    method: "execute_kw",
                    args: [
                        DB,
                        uid,
                        PASSWORD,
                        'product.template',
                        'search_read',
                        [[
                            ['default_code', 'in', FEATURED_CODES],
                            ['website_published', '=', true]
                        ]],
                        {
                            fields: [
                                "id", "name", "default_code", "description_purchase", "website_url", 
                                "description_sale", "list_price", "currency_id", 
                                "image_512"
                            ],
                            context: { bin_size: true }
                        }
                    ]
                },
                id: 2
            })
        });

        const dataJson = await dataResponse.json();

        if (dataJson.error) {
            throw new Error(`Error en consulta: ${dataJson.error.data?.message || dataJson.error.message}`);
        }

        const productosConImagen = dataJson.result.map(producto => ({
            ...producto,
            image_url: `${ODOO_URL}/web/image/product.template/${producto.id}/image_512`
        }));

        res.json(productosConImagen);

    } catch (error) {
        console.error('Error en el servidor API:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/productoshagaloustedmismo', async (req, res) => {
    try {
        const authResponse = await fetch(`${ODOO_URL}/jsonrpc`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jsonrpc: "2.0",
                method: "call",
                params: {
                    service: "common",
                    method: "authenticate",
                    args: [DB, USERNAME, PASSWORD, {}]
                },
                id: 1
            })
        });

        const authData = await authResponse.json();

        if (authData.error) {
            throw new Error(`Odoo Error: ${authData.error.data?.message || authData.error.message}`);
        }

        const uid = authData.result;
        if (!uid) {
            return res.status(401).json({ error: "Autenticación fallida. Verifica que el nombre de tu base de datos en la variable DB sea exacto." });
        }

        const dataResponse = await fetch(`${ODOO_URL}/jsonrpc`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jsonrpc: "2.0",
                method: "call",
                params: {
                    service: "object",
                    method: "execute_kw",
                    args: [
                        DB,
                        uid,
                        PASSWORD,
                        'product.template',
                        'search_read',
                        [[
                            ['default_code', 'in', DO_IT_YOURSELF_CODES],
                            ['website_published', '=', true]
                        ]],
                        {
                            fields: [
                                "id", "name", "default_code", "description_purchase", "website_url", 
                                "description_sale", "list_price", "currency_id", 
                                "image_512"
                            ],
                            context: { bin_size: true }
                        }
                    ]
                },
                id: 2
            })
        });

        const dataJson = await dataResponse.json();

        if (dataJson.error) {
            throw new Error(`Error en consulta: ${dataJson.error.data?.message || dataJson.error.message}`);
        }

        const productosConImagen = dataJson.result.map(producto => ({
            ...producto,
            image_url: `${ODOO_URL}/web/image/product.template/${producto.id}/image_512`
        }));

        res.json(productosConImagen);

    } catch (error) {
        console.error('Error en el servidor API:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/serviciosdesuscripcion', async (req, res) => {
    try {
        const authResponse = await fetch(`${ODOO_URL}/jsonrpc`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jsonrpc: "2.0",
                method: "call",
                params: {
                    service: "common",
                    method: "authenticate",
                    args: [DB, USERNAME, PASSWORD, {}]
                },
                id: 1
            })
        });

        const authData = await authResponse.json();

        if (authData.error) {
            throw new Error(`Odoo Error: ${authData.error.data?.message || authData.error.message}`);
        }

        const uid = authData.result;
        if (!uid) {
            return res.status(401).json({ error: "Autenticación fallida. Verifica que el nombre de tu base de datos en la variable DB sea exacto." });
        }

        const dataResponse = await fetch(`${ODOO_URL}/jsonrpc`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jsonrpc: "2.0",
                method: "call",
                params: {
                    service: "object",
                    method: "execute_kw",
                    args: [
                        DB,
                        uid,
                        PASSWORD,
                        'product.template',
                        'search_read',
                        [[
                            ['id', 'in', MONITORING_SERVICES],
                            ['website_published', '=', true]
                        ]],
                        {
                            fields: [
                                "id", "name", "website_url", "list_price", "currency_id", 
                                "image_512"
                            ],
                            context: { bin_size: true }
                        }
                    ]
                },
                id: 2
            })
        });

        const dataJson = await dataResponse.json();

        if (dataJson.error) {
            throw new Error(`Error en consulta: ${dataJson.error.data?.message || dataJson.error.message}`);
        }

        const productosConImagen = dataJson.result.map(producto => ({
            ...producto,
            image_url: `${ODOO_URL}/web/image/product.template/${producto.id}/image_512`
        }));

        res.json(productosConImagen);

    } catch (error) {
        console.error('Error en el servidor API:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/alarmdotcompaquetes', async (req, res) => {
    try {
        const authResponse = await fetch(`${ODOO_URL}/jsonrpc`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jsonrpc: "2.0",
                method: "call",
                params: {
                    service: "common",
                    method: "authenticate",
                    args: [DB, USERNAME, PASSWORD, {}]
                },
                id: 1
            })
        });

        const authData = await authResponse.json();

        if (authData.error) {
            throw new Error(`Odoo Error: ${authData.error.data?.message || authData.error.message}`);
        }

        const uid = authData.result;
        if (!uid) {
            return res.status(401).json({ error: "Autenticación fallida. Verifica que el nombre de tu base de datos en la variable DB sea exacto." });
        }

        const dataResponse = await fetch(`${ODOO_URL}/jsonrpc`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jsonrpc: "2.0",
                method: "call",
                params: {
                    service: "object",
                    method: "execute_kw",
                    args: [
                        DB,
                        uid,
                        PASSWORD,
                        'product.template',
                        'search_read',
                        [[
                            ['default_code', 'in', ALARM_DOT_COM_PACKAGES],
                            ['website_published', '=', true]
                        ]],
                        {
                            fields: [
                                "id", "name", "default_code", "description_purchase", "website_url", 
                                "description_sale", "list_price", "currency_id", 
                                "image_512"
                            ],
                            context: { bin_size: true }
                        }
                    ]
                },
                id: 2
            })
        });

        const dataJson = await dataResponse.json();

        if (dataJson.error) {
            throw new Error(`Error en consulta: ${dataJson.error.data?.message || dataJson.error.message}`);
        }

        const productosConImagen = dataJson.result.map(producto => ({
            ...producto,
            image_url: `${ODOO_URL}/web/image/product.template/${producto.id}/image_512`
        }));

        res.json(productosConImagen);

    } catch (error) {
        console.error('Error en el servidor API:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/categoryreferencetree', async (req, res) => {
    try {
        res.json(categoryReferenceTree);
    } catch (error) {
        console.error('Error en el servidor API:', error.message);
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({ status: 'La API de Maple Alarm Systems está funcionando correctamente', endpoint: '/api/carruselprincipal & /api/productos & /api/productoshagaloustedmismo & /api/serviciosdesuscripcion & /api/alarmdotcompaquetes & /api/categoryreferencetree'});
});

app.listen(PORT, () => {
    console.log(`Servidor API JSON-RPC corriendo en http://localhost:${PORT}/api/productos`);
});