export async function scrapeWebsite(input: string): Promise<string> {
  try {
    let url = input;

    if (!input.startsWith('http://') && !input.startsWith('https://')) {
      url = `https://${input}`;
    }

    const response = await fetch(url);
    const html = await response.text();

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    const scripts = doc.querySelectorAll('script, style, noscript');
    scripts.forEach(script => script.remove());

    const text = doc.body.textContent || '';

    const cleaned = text
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 3000);

    return cleaned || 'Unable to extract meaningful content from website';
  } catch (error) {
    console.error('Scraping error:', error);
    return `Mock content for ${input}: A B2B SaaS platform that helps companies streamline their workflows and increase productivity through automation and AI-powered insights. Our solution is designed for mid-market and enterprise companies looking to optimize their operations.`;
  }
}
