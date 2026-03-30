import * as cheerio from "cheerio";

const ALADIN_BASE_URL = "https://www.aladin.co.kr";
const DEFAULT_HEADERS = {
  "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36",
  "accept-language": "ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7"
};
const PAGE_UNIT = "쪽";
const CATEGORY_FOLD_TEXT = "접기";
const TITLE_SUFFIX = /\s*:\s*\uC54C\uB77C\uB518$/;
const TOTAL_COUNT_REGEX = /\uC774\s*\uBD84\uC57C\uC5D0\s*([\d,]+)\s*\uAC1C\uC758\s*\uC0C1\uD488\uC774\s*\uC788\uC2B5\uB2C8\uB2E4/;
const LIST_PRICE_REGEX = /\uC815\uAC00\s*([\d,]+)\s*\uC6D0/;

function normalizeText(value) {
  return String(value ?? "")
    .replace(/\u00a0/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toAbsoluteUrl(url) {
  if (!url) {
    return "";
  }

  return new URL(url, ALADIN_BASE_URL).toString();
}

function parseNumber(value) {
  const digits = String(value ?? "").replace(/[^\d]/g, "");
  return digits ? Number(digits) : null;
}

function readMeta($, selector, attribute = "content") {
  return normalizeText($(selector).attr(attribute));
}

function parseJsonLd($) {
  const blocks = $('script[type="application/ld+json"]')
    .map((_, node) => $(node).html())
    .get()
    .map((raw) => raw?.trim())
    .filter(Boolean);

  for (const block of blocks) {
    try {
      return JSON.parse(block);
    } catch {
      continue;
    }
  }

  return null;
}

function parseBookCard($card, $) {
  const titleLink = $card.find("a.bo3").first();
  const detailUrl = toAbsoluteUrl(titleLink.attr("href"));
  const metaLine = normalizeText($card.find(".ss_book_list ul li").eq(1).text());
  const metaParts = metaLine.split("|").map((part) => normalizeText(part)).filter(Boolean);
  const priceItem = $card.find(".ss_book_list ul li").eq(2);
  const listPrice = parseNumber(priceItem.contents().first().text());
  const salePrice = parseNumber(priceItem.find(".ss_p2 em").first().text()) || parseNumber(priceItem.text());
  const imageUrl = $card.find('.cover_area img[src*="cover"]').attr("src") || $card.find(".cover_area img").first().attr("src");

  return {
    title: normalizeText(titleLink.text()),
    author: metaParts[0] ?? "",
    publisher: metaParts[1] ?? "",
    pub_date: metaParts[2] ?? "",
    isbn: null,
    image_url: toAbsoluteUrl(imageUrl),
    price: listPrice ?? salePrice,
    sale_price: salePrice ?? listPrice,
    url: detailUrl
  };
}

function parseBasicInfo($) {
  const info = {
    page: null,
    size: "",
    weight: "",
    isbn: ""
  };

  $(".conts_info_list1 li").each((_, node) => {
    const text = normalizeText($(node).text());

    if (!text) {
      return;
    }

    if (text.includes(PAGE_UNIT)) {
      info.page = parseNumber(text);
      return;
    }

    if (/\d+\s*[*xX]\s*\d+/.test(text)) {
      info.size = text.replace(/\s/g, "");
      return;
    }

    if (text.endsWith("g")) {
      info.weight = text;
      return;
    }

    if (text.startsWith("ISBN")) {
      info.isbn = normalizeText(text.replace(/^ISBN\s*:\s*/i, ""));
    }
  });

  return info;
}

function parseCategories($) {
  return $("#ulCategory li")
    .map((_, node) => {
      const parts = $(node)
        .find("a")
        .map((__, anchor) => normalizeText($(anchor).text()))
        .get()
        .filter((part) => part && part !== CATEGORY_FOLD_TEXT);

      return parts.join(" > ");
    })
    .get()
    .filter(Boolean);
}

function parseCardReviewImages($) {
  const urls = $(".cardreview_swiper img, .swiper-container.cardreview_swiper img")
    .map((_, node) => toAbsoluteUrl($(node).attr("src")))
    .get()
    .filter(Boolean);

  return [...new Set(urls)];
}

function extractDetailTextFallbacks($, jsonLd) {
  const description = readMeta($, 'meta[name="description"]') || normalizeText(jsonLd?.description);

  return {
    book_review: description,
    index: "",
    inside: "",
    author_detail: "",
    publisher_review: {
      images: parseCardReviewImages($),
      review: description
    }
  };
}

function buildListUrl({
  branchType = 1,
  page = 1,
  pageSize = 25,
  newType = "SpecialNew",
  sortOrder,
  categoryId
} = {}) {
  const url = new URL("/shop/common/wnew.aspx", ALADIN_BASE_URL);

  url.searchParams.set("BranchType", String(branchType));

  if (newType) {
    url.searchParams.set("NewType", newType);
  }

  if (page > 1) {
    url.searchParams.set("page", String(page));
  }

  if (pageSize) {
    url.searchParams.set("ViewRowsCount", String(pageSize));
  }

  if (sortOrder) {
    url.searchParams.set("SortOrder", String(sortOrder));
  }

  if (categoryId) {
    url.searchParams.set("CID", String(categoryId));
  }

  return url;
}

async function fetchHtml(url) {
  const response = await fetch(url, {
    headers: DEFAULT_HEADERS
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url} (${response.status})`);
  }

  return response.text();
}

export async function fetchBookList(options = {}) {
  const url = buildListUrl(options);
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  const items = $(".ss_book_box")
    .map((_, element) => parseBookCard($(element), $))
    .get();
  const bodyText = normalizeText($("body").text());
  const totalCountText = normalizeText(bodyText.match(TOTAL_COUNT_REGEX)?.[1]);

  return {
    url: url.toString(),
    total_count: parseNumber(totalCountText),
    items
  };
}

export async function fetchBookDetail(input) {
  const detailUrl = typeof input === "string"
    ? new URL(input, ALADIN_BASE_URL).toString()
    : input?.url
      ? new URL(input.url, ALADIN_BASE_URL).toString()
      : input?.itemId
        ? new URL(`/shop/wproduct.aspx?ItemId=${input.itemId}`, ALADIN_BASE_URL).toString()
        : "";

  if (!detailUrl) {
    throw new Error("A detail url or itemId is required.");
  }

  const html = await fetchHtml(detailUrl);
  const $ = cheerio.load(html);
  const jsonLd = parseJsonLd($);
  const basicInfo = parseBasicInfo($);
  const fallbackContent = extractDetailTextFallbacks($, jsonLd);
  const bodyText = normalizeText($("body").text());
  const title = $("#hd_Title").attr("value") || normalizeText(jsonLd?.name) || readMeta($, 'meta[name="title"]').replace(TITLE_SUFFIX, "");
  const author = readMeta($, 'meta[name="author"]') || normalizeText(jsonLd?.author?.name);
  const publisher = normalizeText(jsonLd?.publisher?.name);
  const pubDate = readMeta($, 'meta[itemprop="datePublished"]') || normalizeText(jsonLd?.workExample?.[0]?.datePublished);
  const salePrice = parseNumber($(".hd_PriceSales").attr("value")) || parseNumber(readMeta($, 'meta[property="og:price"]'));
  const listPriceText = normalizeText(bodyText.match(LIST_PRICE_REGEX)?.[1]);
  const listPrice = parseNumber(listPriceText) || salePrice;

  return {
    title,
    author,
    publisher,
    pub_date: pubDate,
    isbn: basicInfo.isbn || readMeta($, 'meta[property="books:isbn"]') || readMeta($, 'meta[property="og:barcode"]'),
    image_url: readMeta($, 'meta[property="og:image"]'),
    price: listPrice,
    sale_price: salePrice,
    url: detailUrl,
    page: basicInfo.page,
    size: basicInfo.size,
    weight: basicInfo.weight,
    categories: parseCategories($),
    book_review: fallbackContent.book_review,
    index: fallbackContent.index,
    inside: fallbackContent.inside,
    author_detail: fallbackContent.author_detail,
    publisher_review: fallbackContent.publisher_review
  };
}
