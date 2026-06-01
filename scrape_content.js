import fs from 'fs';
import * as cheerio from 'cheerio';

const BASE_URL = 'http://tangail.polytech.gov.bd';

const ROUTES_TO_SCRAPE = [
  { route: '/about/glance', path: '/pages/static-pages/691c1e1d81fc96cef9e65c1e' },
  { route: '/about/history', path: '/pages/static-pages/691c1e1481fc96cef9e657c9' },
  { route: '/about/mission', path: '/pages/static-pages/691c1e1481fc96cef9e657ca' },
  { route: '/about/admin', path: '/pages/static-pages/691c1e1e81fc96cef9e65cb4' },
  { route: '/about/faculty', path: '/views/teacher-list-faculty' },
  { route: '/about/officers', path: '/pages/officers' },
  { route: '/about/staff', path: '/views/staff-list' },
  { route: '/academics/departments', path: '/pages/department-details/691c1eb5dbfbab28ce00860c' },
  { route: '/academics/departments/computer', path: '/pages/department-details/691c1eb5dbfbab28ce00860c' },
  { route: '/academics/departments/civil', path: '/pages/department-details/691c1eb8dbfbab28ce008734' },
  { route: '/academics/departments/electrical', path: '/pages/department-details/691c1eb7dbfbab28ce0086ec' },
  { route: '/academics/departments/mechanical', path: '/pages/department-details/691c1eb6dbfbab28ce00864c' },
  { route: '/academics/curriculum', path: '/pages/static-pages/691c1e0981fc96cef9e65313' },
  { route: '/admission/notices', path: '/site/notices/f2a7dbf2-9590-482a-a9a7-0e62af633c7c/Admission-Notice' },
  { route: '/admission/apply', path: '/site/notices/f2a7dbf2-9590-482a-a9a7-0e62af633c7c/Admission-Notice' },
  { route: '/exams/schedules', path: '/site/notices/4f4dc10b-4299-4c12-ab7f-d5b76cf6bfa7/Routine' },
  { route: '/exams/results', path: '/site/notices/8316fc1b-028c-4a39-bd99-cd8b0222a760/Results' },
  { route: '/services/hostel', path: '/pages/static-pages/691c1e1d81fc96cef9e65c56' },
  { route: '/contact', path: '/site/contact' }
];

async function scrapeAll() {
  const scrapedData = {};

  if (!fs.existsSync('src/data')) {
    fs.mkdirSync('src/data', { recursive: true });
  }

  for (const item of ROUTES_TO_SCRAPE) {
    try {
      console.log('Fetching ' + item.path + ' for ' + item.route + '...');
      const response = await fetch(BASE_URL + item.path, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
        }
      });
      const html = await response.text();
      const $ = cheerio.load(html);

      const bodySection = $('[data-section_type="body"]');
      let contentHtml = '';

      // Decode <rt-renderer encoded-content="..."> base64 elements
      bodySection.find('rt-renderer').each((i, el) => {
        const encoded = $(el).attr('encoded-content');
        if (encoded) {
          const decoded = Buffer.from(encoded, 'base64').toString('utf-8');
          $(el).replaceWith(decoded);
        }
      });

      if (bodySection.length > 0) {
        // Remove junk elements that mess up UI
        bodySection.find('.accessibility-widget, .go-to-top-widget, .error-widget, .print-widget, .content-update-block, .content-tabs-head, .social-content-share-widget, .breadcrumb-widget, .page-header-widget').remove();
        contentHtml = bodySection.html().trim();
      }

      // Check if it was purely dummy content (e.g. error message)
      if (!contentHtml || contentHtml.length < 100 || contentHtml.includes('অনুরোধ করা পৃষ্ঠাটি খুঁজে পাওয়া যায়নি')) {
        console.log(`Skipping dummy/empty page for ${item.route}`);
        continue;
      }

      // Clean up internal links and styles
      contentHtml = contentHtml.replace(/href="\//g, 'href="' + BASE_URL + '/');
      contentHtml = contentHtml.replace(/src="\//g, 'src="' + BASE_URL + '/');
      contentHtml = contentHtml.replace(/style="[^"]*"/g, ''); 

      scrapedData[item.route] = {
        path: item.path,
        html: contentHtml
      };
    } catch (err) {
      console.error('Failed to scrape ' + item.route + ': ' + err.message);
    }
  }

  fs.writeFileSync('src/data/scrapedPages.json', JSON.stringify(scrapedData, null, 2));
  console.log('Scraping complete! Saved to src/data/scrapedPages.json');
}

scrapeAll();
