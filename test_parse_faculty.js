import fs from 'fs';
import * as cheerio from 'cheerio';

async function testParse() {
  const BASE_URL = 'http://tangail.polytech.gov.bd';
  const url = `${BASE_URL}/views/teacher-list-faculty?page=1`;
  
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'
    }
  });
  
  const html = await response.text();
  const $ = cheerio.load(html);
  
  const faculty = [];
  
  $('.employee-content-widget').each((i, el) => {
    const name = $(el).find('tr').filter((i, tr) => $(tr).find('td').first().text().trim() === 'নাম').find('td').last().text().trim();
    const designation = $(el).find('tr').filter((i, tr) => $(tr).find('td').first().text().trim() === 'পদবি').find('td').last().text().trim();
    const department = $(el).find('tr').filter((i, tr) => $(tr).find('td').first().text().trim() === 'বিভাগ').find('td').last().text().trim();
    const email = $(el).find('tr').filter((i, tr) => $(tr).find('td').first().text().trim() === 'ইমেইল').find('td').last().text().trim();
    let image = $(el).find('.image-section img').attr('src');
    
    if (image && image.startsWith('/')) {
      image = BASE_URL + image;
    }
    
    faculty.push({ name, designation, department, email, image });
  });
  
  console.log(faculty.slice(0, 3));
  console.log(`Found ${faculty.length} entries on page 1`);
}

testParse();
