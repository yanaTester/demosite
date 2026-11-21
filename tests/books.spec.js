import {test, expect} from '@playwright/test';
import {BookStorePage} from '../pages/BookStorePage';

const books = [
    'Git Pocket Guide',
    'Learning JavaScript Design Patterns'
];

for (const book of books) {
    test(`search for a book ${book}`, async ({page}) => {
        const bookStorePage = new BookStorePage(page);
        await page.goto('https://demoqa.com/books');    
        await bookStorePage.searchBook(book);
        await expect(bookStorePage.getBookByTitle(book)).toBeVisible();
        await expect(bookStorePage.bookRows).toHaveCount(1);
    });
}

test('search for a non-existing book', async ({page}) => {
    const bookStorePage = new BookStorePage(page);
    await page.goto('https://demoqa.com/books');    
    await bookStorePage.searchBook('Not Existing Book');
    await expect(bookStorePage.bookRows).toHaveCount(0);
});

test('searching for a book, then clearing the field should show all books', async ({page}) => {
    const bookStorePage = new BookStorePage(page);
    await page.goto('https://demoqa.com/books');
    await bookStorePage.searchBook('Learning JavaScript Design Patterns');
    await expect(bookStorePage.bookRows).toHaveCount(1);
    await bookStorePage.clearSearch();
    await expect(bookStorePage.bookRows).toHaveCount(8); // Assuming there are 8 books in total
});

test('searching for a book and verifying its details', async ({page}) => {
    const bookStorePage = new BookStorePage(page);
    await page.goto('https://demoqa.com/books');
    await bookStorePage.searchBook('Git Pocket Guide');
    await expect(bookStorePage.bookRows.getByText('Richard E. Silverman')).toBeVisible();
    await expect(bookStorePage.bookRows.getByText("O'Reilly Media")).toBeVisible();
});