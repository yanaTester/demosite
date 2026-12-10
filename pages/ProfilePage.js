export class ProfilePage {
    constructor(page) {
        this.page = page;
        this.logoutButton = this.page.getByRole('button', { name: 'Logout' });
        this.deleteAccountButton = this.page.getByRole('button', { name: 'Delete Account' });
        this.deleteAllBooksButton = this.page.getByRole('button', { name: 'Delete All Books' });
        this.goToBookStoreButton = this.page.getByRole('button', { name: 'Go To Book Store' });
        this.bookRows = this.page.locator('tbody tr');
        this.bookRowsDeleteButtons = this.bookRows.locator('button', { name: 'Delete' });
    }

     getBookByTitle(title) {
        return this.page.getByRole('link', { name: title, exact: true });
    }

    getCountOfBooks() {
        return this.bookRows.count();
    }

    async openProfilePage() {
        await this.page.goto('/profile');
    }

    async deleteBookByTitle(title) {
        const bookRow = this.bookRows.filter({ has: this.getBookByTitle(title) });
        await bookRow.bookRowsDeleteButtons.click();
        const popupPromise = this.page.waitForEvent('dialog');
        const dialog = await popupPromise;
        expect(dialog.message()).toContain('Are you sure you want to delete this book?');
        await dialog.accept();
    }
}