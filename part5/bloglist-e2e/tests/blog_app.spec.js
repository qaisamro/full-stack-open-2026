const { test, expect } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

test.describe('Blog app', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      }
    })
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Another User',
        username: 'another',
        password: 'salainen'
      }
    })

    await page.goto('/')
  })

  test('login form is shown', async ({ page }) => {
    await expect(page.getByText('log in to application')).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  test.describe('login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')

      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'wrong')

      const errorDiv = page.locator('.error')
      await expect(errorDiv).toContainText('wrong username or password')
      await expect(page.getByText('Matti Luukkainen logged in')).not.toBeVisible()
    })
  })

  test.describe('when logged in', () => {
    test.beforeEach(async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'a blog created by playwright', 'Playwright', 'https://example.com/playwright')

      await expect(page.locator('.blog').filter({ hasText: 'a blog created by playwright' })).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, 'a blog to like', 'Playwright', 'https://example.com/like')

      const blog = page.locator('.blog').filter({ hasText: 'a blog to like' })
      await blog.getByRole('button', { name: 'view' }).click()
      await expect(blog.getByText('likes 0')).toBeVisible()

      await blog.getByRole('button', { name: 'like' }).click()
      await expect(blog.getByText('likes 1')).toBeVisible()
    })

    test('a blog can be deleted by its creator', async ({ page }) => {
      await createBlog(page, 'a blog to delete', 'Playwright', 'https://example.com/delete')

      const blog = page.locator('.blog').filter({ hasText: 'a blog to delete' })
      await blog.getByRole('button', { name: 'view' }).click()

      page.on('dialog', async (dialog) => {
        await dialog.accept()
      })
      await blog.getByRole('button', { name: 'remove' }).click()

      await expect(page.locator('.blog').filter({ hasText: 'a blog to delete' })).toHaveCount(0)
    })

    test('only the creator sees the delete button', async ({ page }) => {
      await createBlog(page, 'a blog by matti', 'Playwright', 'https://example.com/creator')

      await page.getByRole('button', { name: 'logout' }).click()
      await loginWith(page, 'another', 'salainen')
      await expect(page.getByText('Another User logged in')).toBeVisible()

      const blog = page.locator('.blog').filter({ hasText: 'a blog by matti' })
      await blog.getByRole('button', { name: 'view' }).click()

      await expect(blog.getByRole('button', { name: 'remove' })).toHaveCount(0)
    })

    test('blogs are ordered by likes', async ({ page }) => {
      await createBlog(page, 'first blog', 'Playwright', 'https://example.com/first')
      await createBlog(page, 'second blog', 'Playwright', 'https://example.com/second')
      await createBlog(page, 'third blog', 'Playwright', 'https://example.com/third')

      const likeBlog = async (title, times) => {
        const blog = page.locator('.blog').filter({ hasText: title })
        await blog.getByRole('button', { name: 'view' }).click()
        for (let i = 1; i <= times; i++) {
          await blog.getByRole('button', { name: 'like' }).click()
          await expect(blog.getByText(`likes ${i}`)).toBeVisible()
        }
        await blog.getByRole('button', { name: 'hide' }).click()
      }

      await likeBlog('third blog', 2)
      await likeBlog('second blog', 1)

      const blogTexts = await page.locator('.blog').allTextContents()
      const titlesInOrder = blogTexts.map((text) => {
        if (text.includes('first blog')) return 'first blog'
        if (text.includes('second blog')) return 'second blog'
        return 'third blog'
      })

      expect(titlesInOrder).toEqual(['third blog', 'second blog', 'first blog'])
    })
  })
})
