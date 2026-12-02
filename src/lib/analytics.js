import { hasConsent } from '@/lib/privacy-consent'

function currentPagePath() {
  if (typeof window === 'undefined') return ''
  return `${window.location.pathname}${window.location.search}`
}

const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/$/, '')
const leadEndpoint = process.env.NEXT_PUBLIC_LEAD_CAPTURE_ENDPOINT || ''
const interactionEndpoint = supabaseUrl
  ? `${supabaseUrl}/functions/v1/ft-lead-interaktion`
  : leadEndpoint.replace(/ft-lead-anfrage\/?$/, 'ft-lead-interaktion')

function deviceClass() {
  const width = window.innerWidth || 0
  if (width < 768) return 'mobile'
  if (width < 1100) return 'tablet'
  return 'desktop'
}

// Anonymous first-party log in Supabase (ft_lead_interaktionen). It stores no
// IP, cookie or visitor ID, so it runs regardless of marketing consent and
// gives the client report counts that GA4 misses when cookies are declined.
function logInteraction(eventType, details = {}) {
  if (typeof window === 'undefined' || !interactionEndpoint.includes('ft-lead-interaktion')) return

  const params = new URLSearchParams(window.location.search)
  const body = JSON.stringify({
    eventType,
    pagePath: window.location.pathname,
    utmSource: params.get('utm_source'),
    utmMedium: params.get('utm_medium'),
    utmCampaign: params.get('utm_campaign'),
    fromGoogleAds: params.has('gclid') || params.has('gbraid') || params.has('wbraid'),
    device: deviceClass(),
    details,
  })

  try {
    // text/plain keeps sendBeacon a simple request (no CORS preflight) and the
    // beacon survives the page handing off to the phone or mail app.
    const sent = navigator.sendBeacon?.(interactionEndpoint, new Blob([body], { type: 'text/plain' }))
    if (!sent) {
      fetch(interactionEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body,
        keepalive: true,
      }).catch(() => {})
    }
  } catch {
    // Logging must never break the click.
  }
}

// GA4 property "FT Sicherheitstechnik Website" (properties/564943700).
export const GA4_MEASUREMENT_ID = 'G-WP3LJBNJSM'
export const GOOGLE_ADS_ID = 'AW-960863776'
/* "Website Clicks To Call" (conversion action 7842111804): a tap on any tel:
   link. It counts the tap, not whether the call connected or how long it ran. */
const GOOGLE_ADS_PHONE_CLICK_LABEL = 'K4k1CLzCtJsdEKC8lsoD'
/* "Call (+49 621 159 647 34)" (conversion action 7841793083): calls to the
   Google forwarding number shown to ad visitors, counted from 15 seconds. */
export const GOOGLE_ADS_WEBSITE_CALL_LABEL = 'lECCLuIoZsdEKC8lsoD'
/* "Formularanfrage Website (bestätigt)" (conversion action 7919573267), the
   primary lead conversion since 2026-11-27. It is sent only here, after the
   lead endpoint confirmed the submission. The older "Website Lead - Contact
   Form" action was fired on every page load by the old GTM container (removed
   2026-12-02); it is secondary in Google Ads and not used by the site. */
const GOOGLE_ADS_LEAD_LABEL = 'nNzbCJOyrMAdEKC8lsoD'
const GOOGLE_ADS_CONVERSION_LABELS = {
  contact_form: GOOGLE_ADS_LEAD_LABEL,
  configurator: GOOGLE_ADS_LEAD_LABEL,
}

export function createAnalyticsEventId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function pushDataLayer(event, parameters = {}) {
  if (typeof window === 'undefined' || !hasConsent('marketing')) return

  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments)
  }
  // send_to keeps these events in GA4. Without it gtag.js also sends them to
  // every configured Ads destination, and the website-call config would count
  // each contact_click or configurator step as a "Call" conversion.
  window.gtag('event', event, {
    send_to: GA4_MEASUREMENT_ID,
    page_path: currentPagePath(),
    ...parameters,
  })
}

function sendGoogleAdsConversion(conversionLabel, eventId) {
  if (typeof window === 'undefined' || !hasConsent('marketing') || !conversionLabel) return

  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('event', 'conversion', {
    send_to: `${GOOGLE_ADS_ID}/${conversionLabel}`,
    ...(eventId ? { transaction_id: eventId } : {}),
  })
}

function trackGoogleAdsConversion(leadType, eventId) {
  sendGoogleAdsConversion(GOOGLE_ADS_CONVERSION_LABELS[leadType], eventId)
}

export function trackLeadGenerated({
  eventId,
  formName,
  subject,
  customerType,
  configurator,
}) {
  const isConfigurator = formName === 'System-Konfigurator'
  const leadType = isConfigurator ? 'configurator' : 'contact_form'

  pushDataLayer('generate_lead', {
    event_id: eventId,
    lead_type: leadType,
    form_name: formName || 'Unbekanntes Formular',
    lead_service: subject || 'Nicht angegeben',
    customer_type: customerType || 'Nicht angegeben',
    object_type: configurator?.objekt || 'Nicht angegeben',
  })
  trackGoogleAdsConversion(leadType, eventId)
}

export function trackContactClick(contactMethod) {
  logInteraction(`${contactMethod}_click`)
  pushDataLayer('contact_click', {
    contact_method: contactMethod,
  })
  if (contactMethod === 'phone') sendGoogleAdsConversion(GOOGLE_ADS_PHONE_CLICK_LABEL)
}

export function trackConfiguratorProgress(stage, stepNumber, parameters = {}) {
  if (stage === 'start' || stage === 'final_step') {
    logInteraction(`configurator_${stage}`, { object_type: parameters.object_type || '' })
  }
  pushDataLayer('configurator_progress', {
    configurator_stage: stage,
    step_number: stepNumber,
    ...parameters,
  })
}
