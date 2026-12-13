export const bookConsultUrl =
  'https://cal.eu/cognumi-ltd-w5iyjv/call-with-rumi';

export const brightCertUrl = 'https://brightcert.co.uk/';

export const brightCertLaunchPostUrl =
  'https://dev.to/rumi7911/brightcert-cyber-essential-readiness-for-uk-smes-3p2f';

export const foundationPostUrl =
  'https://www.linkedin.com/posts/muhammad-sohaib-roomi_cybersecurity-mastersdegree-graduation-activity-7062816946907410432-Tg0I?utm_source=share&utm_medium=member_desktop&rcm=ACoAACChiXABeYaRw9vBpqAIqG_DiMW5rNyYHP0';

export const mobileAppsBookGumroadUrl =
  'https://7473058993988.gumroad.com/l/xtaqht';

export const mobileAppsBookAmazonUrl =
  'https://www.amazon.com/dp/B0H3CZMJKZ';

export const mobileAppsBookLeanpubUrl =
  'https://leanpub.com/mobileapps-with-claudecode';

export const mobileAppsBookMediumUrl =
  'https://medium.com/@sohaib.7911/i-built-4-real-mobile-apps-with-no-coding-background-heres-the-exact-workflow-step-by-step-ac7b784be166';

export const mobileAppsBookDevToUrl =
  'https://dev.to/rumi7911/i-built-4-real-mobile-apps-with-no-coding-background-heres-the-exact-workflow-69k';

export const hashnodeUrl = 'https://cognumi.hashnode.dev/';

export const agentTalentBuilderUrl =
  'https://agentalent.ai/builders/ce3b41ea-2b9f-40fc-aa57-36f6ebebc6a9';

export const relevanceAiAgentUrl =
  'https://marketplace.relevanceai.com/listing/881ce9f8-f300-478b-82ef-52055d3c833c';

export const relevanceAiAgentTwoUrl =
  'https://marketplace.relevanceai.com/listing/5fcb788a-6974-4c70-a6c7-1f9b22577d80';

export const relevanceAiAgentThreeUrl =
  'https://marketplace.relevanceai.com/listing/b48057c2-ce33-4738-a24e-5f8e28aa4f72';

export const newsletterUrl = 'https://brightcertbrief.beehiiv.com/';

export const newsletterLatestIssueUrl =
  'https://brightcertbrief.beehiiv.com/p/brightcert-brief-1';

// UTM tags let beehiiv's acquisition report show which placement drove a signup.
export function newsletterLink(placement: string) {
  const params = new URLSearchParams({
    utm_source: 'portfolio',
    utm_medium: placement,
    utm_campaign: 'brightcert_brief',
  });
  return `${newsletterUrl}?${params.toString()}`;
}
