/**
 * Demo deployments (DEMO_MODE=true, e.g. the Vercel demo) show a notice to visitors,
 * are kept out of search results, and mark their notification emails as coming from the demo.
 * Leave DEMO_MODE out on the real website.
 */
export const isDemo = () => process.env.DEMO_MODE === 'true'
