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
        const bookRow = this.bookRows.filter({
            has: this.getBookByTitle(title)
        });

        if (await bookRow.count() > 0) {
            // Confirm deletion in the DOM modal window
            await bookRow.getByTitle('Delete').click();

            await this.page.getByRole('button', { name: 'OK', exact: true }).click();

            // Waiting for a browser alert
            const dialogPromise = this.page.waitForEvent('dialog');
            await this.page.getByRole('button', { name: 'OK', exact: true }).click();

            // The alert should appear here once confirmed
            const dialog = await dialogPromise;

            return dialog;
        } else {
            return null; // No book found with the given title
        }
    }
}