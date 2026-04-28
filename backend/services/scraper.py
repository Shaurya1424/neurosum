from newspaper import Article


def scrape_article(url: str) -> str:
    article = Article(url)
    article.download()
    article.parse()
    return article.text
