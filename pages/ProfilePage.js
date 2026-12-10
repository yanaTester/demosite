export class ProfilePage {
    constructor(page) {
        this.page = page;
        this.logoutButton = this.page.getByRole('button', { name: 'Logout' });
        this.deleteAccountButton = this.page.getByRole('button', { name: 'Delete Account' });
        this.deleteAllBooksButton = this.page.getByRole('button', { name: 'Delete All Books' });
        this.goToBookStoreButton = this.page.getByRole('button', { name: 'Go To Book Store' });
        this.bookRows = this.page.locator('tbody tr');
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
        const popupPromise = this.page.waitForEvent('dialog');
        await bookRow.getByTitle('Delete').click();
        const dialog = await popupPromise;
        expect(dialog.message()).toContain('Do you want to delete this book?');
        await dialog.accept();
    }
}