import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

describe('<BlogForm />', () => {
  test('calls the handler with the right details when a new blog is created', async () => {
    const user = userEvent.setup()
    const createBlog = vi.fn()

    render(<BlogForm createBlog={createBlog} />)

    await user.type(screen.getByLabelText(/title/i), 'Testing forms')
    await user.type(screen.getByLabelText(/author/i), 'Qais Amro')
    await user.type(screen.getByLabelText(/url/i), 'https://example.com/testing-forms')

    await user.click(screen.getByText('create'))

    expect(createBlog.mock.calls).toHaveLength(1)
    expect(createBlog.mock.calls[0][0]).toEqual({
      title: 'Testing forms',
      author: 'Qais Amro',
      url: 'https://example.com/testing-forms'
    })
  })
})
