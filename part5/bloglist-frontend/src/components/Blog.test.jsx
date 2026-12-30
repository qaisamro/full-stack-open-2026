import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

describe('<Blog />', () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'Qais Amro',
    url: 'https://example.com/component-testing',
    likes: 5,
    user: {
      username: 'qais',
      name: 'Qais Amro'
    }
  }

  const user = {
    username: 'qais',
    name: 'Qais Amro'
  }

  test('renders title and author, but not url or likes by default', () => {
    const { container } = render(
      <Blog blog={blog} handleLike={() => {}} handleRemove={() => {}} user={user} />
    )

    const div = container.querySelector('.blog')
    expect(div).toHaveTextContent('Component testing is done with react-testing-library')
    expect(div).toHaveTextContent('Qais Amro')
    expect(div).not.toHaveTextContent('https://example.com/component-testing')
    expect(div).not.toHaveTextContent('likes 5')
  })

  test('clicking the view button shows url and likes', async () => {
    const userEvents = userEvent.setup()

    render(
      <Blog blog={blog} handleLike={() => {}} handleRemove={() => {}} user={user} />
    )

    const button = screen.getByText('view')
    await userEvents.click(button)

    expect(screen.getByText('https://example.com/component-testing')).toBeDefined()
    expect(screen.getByText('likes 5')).toBeDefined()
  })

  test('clicking the like button twice calls the handler twice', async () => {
    const userEvents = userEvent.setup()
    const mockHandler = vi.fn()

    render(
      <Blog blog={blog} handleLike={mockHandler} handleRemove={() => {}} user={user} />
    )

    await userEvents.click(screen.getByText('view'))
    const likeButton = screen.getByText('like')
    await userEvents.click(likeButton)
    await userEvents.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})
