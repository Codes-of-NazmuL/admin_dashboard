import fs from 'fs';
import * as cheerio from 'cheerio';

const BASE_URL = 'http://tangail.polytech.gov.bd';

const ROUTES = [
  { 
    id: 'faculty', 
    url: '/views/teacher-list-faculty',
    type: 'teacher' // The HTML structure uses employee-content-widget for teachers
  },
  { 
    id: 'officers', 
    url: '/pages/officers',
    type: 'teacher' 
  }
];

async function fetchPage(url, page) {
  const targetUrl = `${BASE_URL}${url}?page=${page}`;
  console.log(`Fetching ${targetUrl}...`);
  const response = await fetch(targetUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0' }
  });
  return await response.text();
}

async function scrapeDirectory() {
  const directoryData = {
    faculty: [],
    officers: []
  };

  if (!fs.existsSync('src/data')) {
    fs.mkdirSync('src/data', { recursive: true });
  }

  for (const route of ROUTES) {
    let currentPage = 1;
    let hasNextPage = true;

    while (hasNextPage) {
      try {
        const html = await fetchPage(route.url, currentPage);
        const $ = cheerio.load(html);
        
        // Decode rt-renderer tags
        $('rt-renderer').each((i, el) => {
          const encoded = $(el).attr('encoded-content');
          if (encoded) {
            const decoded = Buffer.from(encoded, 'base64').toString('utf-8');
            $(el).replaceWith(decoded);
          }
        });

        // Some pages have department headers like `<h3>নন-টেক</h3>`
        // We can find `.employee-content-widget` 
        const widgets = $('.employee-content-widget');
        
        if (widgets.length === 0) {
          hasNextPage = false;
          break;
        }

        widgets.each((i, el) => {
          const name = $(el).find('tr').filter((i, tr) => $(tr).find('td').first().text().trim() === 'নাম').find('td').last().text().trim();
          const designation = $(el).find('tr').filter((i, tr) => $(tr).find('td').first().text().trim() === 'পদবি').find('td').last().text().trim();
          const department = $(el).find('tr').filter((i, tr) => $(tr).find('td').first().text().trim() === 'বিভাগ').find('td').last().text().trim();
          const facultyGroup = $(el).find('tr').filter((i, tr) => $(tr).find('td').first().text().trim() === 'অনুষদ').find('td').last().text().trim();
          const email = $(el).find('tr').filter((i, tr) => $(tr).find('td').first().text().trim() === 'ইমেইল').find('td').last().text().trim();
          const mobile = $(el).find('tr').filter((i, tr) => $(tr).find('td').first().text().trim() === 'মোবাইল').find('td').last().text().trim();
          let image = $(el).find('.image-section img').attr('src');
          
          if (image && image.startsWith('/')) {
            image = BASE_URL + image;
          }

          directoryData[route.id].push({
            id: `${route.id}-${currentPage}-${i}`,
            name,
            designation,
            department: department || facultyGroup || 'Unknown',
            email,
            mobile,
            image
          });
        });

        // Check if there is a next page
        const nextBtn = $('.pagination .next-btn');
        if (nextBtn.length > 0 && nextBtn.attr('data-page')) {
          const nextPageNum = parseInt(nextBtn.attr('data-page'), 10);
          if (nextPageNum > currentPage) {
            currentPage = nextPageNum;
          } else {
            hasNextPage = false; // Next button exists but page number isn't greater (usually means we reached end or it's a bug in pagination)
          }
        } else {
           // Also check if we just got a list of pages and we haven't reached the end
           const activePage = $('.pagination .page-item.active').text().trim();
           if (activePage) {
             const activeNum = parseInt(activePage);
             // See if there's an element with text activeNum + 1
             const nextLink = $('.pagination .page-item').filter((i, el) => $(el).text().trim() == (activeNum + 1).toString());
             if (nextLink.length > 0) {
               currentPage = activeNum + 1;
             } else {
               hasNextPage = false;
             }
           } else {
             hasNextPage = false;
           }
        }

        // Failsafe limit
        if (currentPage > 30) break; 
        
      } catch (err) {
        console.error(`Failed on ${route.id} page ${currentPage}:`, err);
        hasNextPage = false;
      }
    }
    console.log(`Finished ${route.id}: found ${directoryData[route.id].length} entries.`);
  }

  fs.writeFileSync('src/data/directoryData.json', JSON.stringify(directoryData, null, 2));
  console.log('Saved to src/data/directoryData.json');
}

scrapeDirectory();
