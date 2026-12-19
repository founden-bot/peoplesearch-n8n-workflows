# PeopleSearch.im n8n Workflow Templates

6 importable, schema-validated n8n JSON workflow templates for automated B2B lead generation, Google Sheets enrichment, CRM account research, bulk SMTP email verification, and AI Agent MCP tool execution. Works natively on **n8n Cloud** (via the **Verified n8n Cloud community node** `n8n-nodes-peoplesearch@0.2.3`, or zero-node HTTP Request / MCP Client) and **self-hosted n8n**. Pay-as-you-go credit packs start at **$5 for 100 credits** (never expire, no subscription) with automatic credit refund on unfound emails.

## Included Templates (`workflows/`)

1. `workflows/enrich-google-sheet.json`: Read rows of names + companies from Google Sheets -> find live SMTP-verified work emails -> write back to Sheet.
2. `workflows/lead-list-google-sheets.json`: Plain-English ICP query -> unlock full B2B profiles + verified work emails -> append to Google Sheets.
3. `workflows/account-research-google-sheets.json`: Target company list -> find CEOs/Founders/Department Heads with verified emails -> enrich account research tracker.
4. `workflows/bulk-email-deliverability-gate.json`: Webhook receives a batch of emails -> live SMTP verification via `/api/v1/tools` (`email-verifier`) -> routes `deliverable` vs `undeliverable` contacts.
6. `workflows/domain-intel-google-sheets.json`: Read a Google Sheet of company domains -> enrich every row with live 24/7 public-web company intel (contacts, tech stack, WHOIS age, MX/SPF/DMARC, open ATS jobs) at 1 credit/domain.
5. `workflows/ai-agent-mcp-prospecting.json`: n8n AI Agent wired via MCP Client Tool node directly to `https://peoplesearch.im/api/mcp` for conversational B2B prospecting.

## How to Import into n8n

1. In n8n, open **Workflows -> Add Workflow -> Menu (top-right) -> Import from File**.
2. Select any JSON file in `workflows/`.
3. Add a Bearer Auth credential with your `PEOPLESEARCH_API_KEY` from [peoplesearch.im/developers](https://peoplesearch.im/developers).
4. Optional for self-hosted n8n: install the official community node `n8n-nodes-peoplesearch` (`npm view n8n-nodes-peoplesearch`).

## API Keys and Prepaid Stripe Credit Packs

1. Get an API key (`sk_sift_...`) at [peoplesearch.im/developers](https://peoplesearch.im/developers) (10 free credits included; preview search works keyless).
2. Top up with one-time prepaid Stripe credit packs at [peoplesearch.im/pricing](https://peoplesearch.im/pricing) (credits never expire, zero seat fees, no required subscription):

| Pack | Price (One-Time) | Credits | Cost / Credit | Typical Output |
| :--- | :--- | :--- | :--- | :--- |
| Trial | $5 | 100 | $0.050 | ~50 full profiles with verified work emails |
| Starter | $19 | 500 | $0.038 | ~250 full profiles with verified work emails |
| Scale | $50 | 1,800 | $0.028 | ~900 full profiles with verified work emails |
| Agency | $150 | 5,600 | $0.027 | ~2,800 full profiles with verified work emails |

Optional monthly rollover plans ($19/mo for 600 credits, $49/mo for 1,800 credits, $149/mo for 6,000 credits) and pay-per-call HTTP 402 endpoints (x402 USDC on Base and Stripe MPP on Tempo USDC.e) are also available. Credits spent on work email lookups are refunded automatically if no verified address is found.

## Run on Apify Store (Pay Per Result, No Login)

Prefer running bulk B2B enrichment inside Apify datasets, schedules, or Apify MCP? PeopleSearch.im publishes **30 pay-per-result Actors** on Apify Store (no LinkedIn cookies, no PeopleSearch.im API key required):

- [Apollo URL Scraper](https://apify.com/peoplesearch/apollo-url-scraper?fpr=hz6zsg): Apollo search URL in, B2B leads + optional verified work emails out ($0.002/lead).
- [LinkedIn Sales Navigator Scraper](https://apify.com/peoplesearch/linkedin-sales-navigator-scraper?fpr=hz6zsg): Sales Navigator URL in, leads + verified work emails out ($0.003/lead).
- [Website Contact Details Scraper](https://apify.com/peoplesearch/website-contact-scraper?fpr=hz6zsg): Bulk emails, phones & social links from company websites ($0.003/site).
- [Tech Stack Detector](https://apify.com/peoplesearch/tech-stack-detector?fpr=hz6zsg): 270+ technologies, CMS, CRM & ad pixels ($0.002/site).
- [Company Job Openings](https://apify.com/peoplesearch/company-job-openings?fpr=hz6zsg), [SEC Form D Funding Leads](https://apify.com/peoplesearch/sec-form-d-funding-leads?fpr=hz6zsg), [GitHub Org Engineering Signals](https://apify.com/peoplesearch/github-org-intel?fpr=hz6zsg), and [SSL/CT Subdomain Finder](https://apify.com/peoplesearch/ssl-ct-subdomains?fpr=hz6zsg).

Full 30-Actor catalog & code recipes: [peoplesearch.im/developers/apify](https://peoplesearch.im/developers/apify) · [founden-bot/apify-b2b-lead-enrichment-workflows](https://github.com/founden-bot/apify-b2b-lead-enrichment-workflows).

## Multi-Assistant MCP & Q1 2027 Prospecting

Use the same PeopleSearch.im API key and shared credit balance ($0 seat fees) across every AI assistant:

- **Claude (Claude.ai, Desktop, Claude Code):** [Claude MCP & Official Plugin Guide](https://peoplesearch.im/mcp/claude)
- **Perplexity (Desktop, Comet, Sonar workflows):** [Perplexity MCP Prospecting Guide](https://peoplesearch.im/mcp/perplexity)
- **Gemini CLI:** Official Gemini CLI Extensions Gallery (`gemini extensions install https://github.com/founden-bot/peoplesearch-mcp`)
- **Pricing:** 10 free credits on signup, Monthly Rollover Plans from $19/mo (unused credits roll over, cancel anytime), or non-expiring packs from $5 at [peoplesearch.im/pricing](https://peoplesearch.im/pricing).
