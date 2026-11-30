import { timingSafeEqual } from "node:crypto";

function secureCompare(received, expected) {
    if (!received || !expected) return false;

    const receivedBuffer = Buffer.from(received, "utf8");
    const expectedBuffer = Buffer.from(expected, "utf8");

    if (receivedBuffer.length !== expectedBuffer.length) {
        return false;
    }

    return timingSafeEqual(receivedBuffer, expectedBuffer);
}

export async function GET() {
    return Response.json({
        service: "odoo-livechat-webhook",
        status: "online",
    });
}

export async function POST(request) {
    try {
        const expectedSecret = process.env.ODOO_WEBHOOK_SECRET;

        if (!expectedSecret) {
            console.error("Falta configurar ODOO_WEBHOOK_SECRET");
            return Response.json(
                { ok: false, error: "Live chat server configuration error" },
                { status: 500 }
            );
        }

        const url = new URL(request.url);
        const receivedSecret = url.searchParams.get("token");

        if (!secureCompare(receivedSecret, expectedSecret)) {
            return Response.json(
                { ok: false, error: "Unauthorized" },
                { status: 401 }
            );
        }

        let payload;

        try {
            payload = await request.json();
        } catch {
            return Response.json(
                { ok: false, error: "Invalid JSON" },
                { status: 400 }
            );
        }

        if (payload?._model !== "discuss.channel") {
            return Response.json(
                { ok: false, error: "Unexpected Odoo model" },
                { status: 400 }
            );
        }

        if (payload.channel_type !== "livechat") {
            return Response.json({
                ok: true,
                ignored: true,
                reason: "Not a livechat session"
            });
        }

        const channelId = Number(payload._id);

        if (!Number.isInteger(channelId) || channelId <= 0) {
            return Response.json(
                { ok: false, error: "Invalid conversation ID" },
                { status: 400 }
            );
        }

        console.log(
            JSON.stringify({
                event: "odoo_livechat_session_created",
                channel_id: channelId,
                created_at: payload.create_date ?? null,
            })
        );

         return Response.json({
      ok: true,
      received: true,
      channel_id: channelId,
    });

    } catch (error) {
        console.error("Webhook error:", error.message);

        return Response.json(
        { ok: false, error: "Internal server error" },
        { status: 500 }
        );
    }
}

//node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"