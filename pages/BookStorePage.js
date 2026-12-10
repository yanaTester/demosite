export class BookStorePage {
    constructor(page) {
        this.page = page;
        this.searchInput = this.page.getByRole('textbox', { name: 'Type to search' });
        this.bookRows = this.page.locator('tbody tr');
    }

    async openBookStorePage() {
        await this.page.goto('/books');
    }

    getBookByTitle(title) {
        return this.page.getByRole('link', { name: title, exact: true });
    }

    async searchBook(title) {
        await this.searchInput.fill(title);
    }

    getCountOfBooks() {
        return this.bookRows.count();
    }

    async clearSearch() {
        await this.searchInput.clear();
    }

    getBookRowByTitle(title) {
        return this.bookRows.filter({ has: this.getBookByTitle(title) });
    }

    async openBookDetailsPage(title) {
        const bookLink = this.getBookByTitle(title);
        await bookLink.click();
    }
}