export class BookDetailsPage {
    constructor(page) { 
        this.page = page;
        this.isbn = this.page.locator('#ISBN-wrapper').locator('#userName-value');
        this.title = this.page.locator('#title-wrapper').locator('#userName-value');
        this.subTitle = this.page.locator('#subtitle-wrapper').locator('#userName-value');
        this.author = this.page.locator('#author-wrapper').locator('#userName-value');
        this.publisher = this.page.locator('#publisher-wrapper').locator('#userName-value');
        this.totalPages = this.page.locator('#pages-wrapper').locator('#userName-value');
        this.description = this.page.locator('#description-wrapper').locator('#userName-value');
        this.website = this.page.locator('#website-wrapper').locator('#userName-value');
        this.backToBookStoreButton = this.page.getByRole('button', { name: 'Back To Book Store' });
        this.addToYourCollectionButton = this.page.getByRole('button', { name: 'Add To Your Collection' });
    }

    async getBookDetails() {
       const [isbn, title, subTitle, author, publisher, totalPages, description, website] = await Promise.all([
            this.isbn.textContent(),
            this.title.textContent(),
            this.subTitle.textContent(),
            this.author.textContent(),
            this.publisher.textContent(),
            this.totalPages.textContent(),
            this.description.textContent(),
            this.website.textContent()
        ]);
        
        return { isbn, title, subTitle, author, publisher, totalPages, description, website };
    }

    async goBackToBookStore() {
        await this.backToBookStoreButton.click();
    }

    async addToYourCollection() {
        await this.addToYourCollectionButton.click();
    }
}