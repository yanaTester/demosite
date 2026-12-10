import {test, expect} from '@playwright/test';
import {BookStorePage} from '../pages/BookStorePage';
import {BookDetailsPage} from '../pages/BookDetailsPage';
import {LoginPage} from '../pages/LoginPage';
import {ProfilePage} from '../pages/ProfilePage';

const books = [
    'Git Pocket Guide',
    'Learning JavaScript Design Patterns'
];

for (const book of books) {
    test(`search for a book ${book}`, async ({page}) => {
        const bookStorePage = new BookStorePage(page);
        await page.goto('/books');    
        await bookStorePage.searchBook(book);
        await expect(bookStorePage.getBookByTitle(book)).toBeVisible();
        await expect(bookStorePage.bookRows).toHaveCount(1);
    });
}

test('search for a non-existing book', async ({page}) => {
    const bookStorePage = new BookStorePage(page);
    await page.goto('/books');    
    await bookStorePage.searchBook('Not Existing Book');
    await expect(bookStorePage.bookRows).toHaveCount(0);
});

test('searching for a book, then clearing the field should show all books', async ({page}) => {
    const bookStorePage = new BookStorePage(page);
    await page.goto('/books');
    await bookStorePage.searchBook('Learning JavaScript Design Patterns');
    await expect(bookStorePage.bookRows).toHaveCount(1);
    await bookStorePage.clearSearch();
    await expect(bookStorePage.bookRows).toHaveCount(8); // Assuming there are 8 books in total
});

test('searching for a book and navigating to its details page', async ({page}) => {
    const bookStorePage = new BookStorePage(page);
    const bookDetailsPage = new BookDetailsPage(page);  
    await bookStorePage.openBookStorePage();
    await bookStorePage.searchBook('Git Pocket Guide');
    await bookStorePage.openBookDetailsPage('Git Pocket Guide');
    const bookDetails = await bookDetailsPage.getBookDetails();
    expect(bookDetails.title).toBe('Git Pocket Guide');
    expect(bookDetails.author).toBe('Richard E. Silverman');
    expect(bookDetails.publisher).toBe("O'Reilly Media");
    const urlRegex = new RegExp(`[?&]search=${bookDetails.isbn}(?:&|$)`);
    await expect(page).toHaveURL(urlRegex); // Check if the URL contains the ISBN as a query parameter
});

test('back to book store from book details page', async ({page}) => {
    const bookStorePage = new BookStorePage(page);
    const bookDetailsPage = new BookDetailsPage(page);
    await bookStorePage.openBookStorePage();
    await bookStorePage.searchBook('Git Pocket Guide');
    await bookStorePage.openBookDetailsPage('Git Pocket Guide');
    await bookDetailsPage.goBackToBookStore();
    await expect(bookStorePage.bookRows).toHaveCount(1); // "Git Pocket Guide" remains in the search field, so one book is displayed.
});

test('add a book to your collection', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.openLoginPage();
    await loginPage.login(process.env.USER_NAME, process.env.USER_PASSWORD);
    await expect(page).toHaveURL('/profile');
    const bookStorePage = new BookStorePage(page);
    const bookDetailsPage = new BookDetailsPage(page);
    await bookStorePage.openBookStorePage();
    await bookStorePage.searchBook('Git Pocket Guide');
    await bookStorePage.openBookDetails('Git Pocket Guide');

    const popupPromise = page.waitForEvent('dialog');
    await bookDetailsPage.addToYourCollection();
    const dialog = await popupPromise;
    expect(dialog.message()).toContain('Book added to your collection.');
    await dialog.accept();

    const profilePage = new ProfilePage(page);
    await profilePage.openProfilePage();
    await expect(profilePage.getBookByTitle('Git Pocket Guide')).toBeVisible();
    await expect(profilePage.bookRows).toHaveCount(1); // Assuming only one book is in the collection after adding

    const dialogDelete = await profilePage.deleteBookByTitle('Git Pocket Guide');

    expect(dialogDelete.message()).toContain('Do you want to delete this book?');
    await dialogDelete.accept();

    await expect(profilePage.getBookByTitle('Git Pocket Guide')).toHaveCount(0);
});