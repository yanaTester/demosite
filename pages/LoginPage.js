export class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = this.page.getByRole('textbox', { name: 'UserName' });
        this.password = this.page.getByRole('textbox', { name: 'Password'});
        this.loginButton = this.page.getByRole('button', { name: 'Login'});
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async openLoginPage() {
        await this.page.goto('/login');
    }
}