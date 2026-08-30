import{Page, Locator} from '@playwright/test'

export class PostPage{
    readonly page: Page
    readonly header: Locator


    constructor(page:Page){
        this.page = page
        this.header = page.getByRole('heading', {name: 'Post List'})
    }

    async goto(){
        await this.page.goto('http://localhost:3000/posts')
    }

    async getPostTitle(){
        return this.page.locator('#posts-list h2').first()
    }
}