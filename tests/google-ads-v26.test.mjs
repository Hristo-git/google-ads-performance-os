import assert from "node:assert/strict";
import { Readable } from "node:stream";
import { test } from "node:test";
import axios from "axios";
import { GoogleAdsApi, enums } from "google-ads-api";

test("v26 report transport preserves manager routing and dashboard row shape", async () => {
    const client = new GoogleAdsApi({ client_id: "fixture", client_secret: "fixture" });
    const customer = client.Customer({
        customer_id: "1234567890",
        login_customer_id: "9876543210",
        refresh_token: "fixture",
    });
    customer.getAccessToken = async () => "fixture-token";
    const originalAdapter = axios.defaults.adapter;
    const queries = [];
    const fixture = {
        campaign: { id: "1234", status: "ENABLED", advertisingChannelType: "SEARCH" },
        segments: { date: "2026-11-30" },
        metrics: { costMicros: "12500000", clicks: "20", conversions: 2 },
        searchTermView: { searchTerm: "fixture term" },
    };

    try {
        axios.defaults.adapter = async (config) => {
            assert.match(config.url, /\/v26\/customers\/1234567890\/googleAds:searchStream$/);
            assert.equal(config.method, "post");
            assert.equal(config.headers.get("login-customer-id"), "9876543210");
            assert.equal(config.headers.has("developer-token"), false);
            assert.equal(config.headers.get("Authorization"), "Bearer fixture-token");
            queries.push(JSON.parse(config.data).query);
            return {
                status: 200,
                statusText: "OK",
                headers: {},
                config,
                data: Readable.from([Buffer.from(JSON.stringify([{ results: [fixture] }]))]),
            };
        };

        const [campaign] = await customer.query(
            "SELECT campaign.id, campaign.status, campaign.advertising_channel_type FROM campaign",
        );
        assert.equal(campaign.campaign.status, enums.CampaignStatus.ENABLED);
        assert.equal(campaign.campaign.advertising_channel_type, enums.AdvertisingChannelType.SEARCH);

        const [day] = await customer.query(
            "SELECT segments.date, metrics.cost_micros, metrics.clicks, metrics.conversions FROM campaign",
        );
        assert.equal(day.segments.date, "2026-11-30");
        assert.equal(day.metrics.cost_micros / 1_000_000, 12.5);
        assert.equal(day.metrics.clicks, 20);
        assert.equal(day.metrics.conversions, 2);

        const [term] = await customer.query("SELECT search_term_view.search_term FROM search_term_view");
        assert.equal(term.search_term_view.search_term, "fixture term");
        assert.equal(queries.length, 3);
    } finally {
        axios.defaults.adapter = originalAdapter;
    }
});
