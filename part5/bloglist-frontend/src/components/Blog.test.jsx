import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

describe('<Blog /> single blog view', () => {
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

  const creator = {
    username: 'qais',
    name: 'Qais Amro'
  }

  const otherUser = {
    username: 'another',
    name: 'Another User'
  }

  test('unauthenticated users see blog information and likes, but no buttons', () => {
    const { container } = render(
      <Blog blog={blog} handleLike={() => {}} handleRemove={() => {}} user={null} />
    )

    const div = container.querySelector('.blog')
    expect(div).toHaveTextContent('Component testing is done with react-testing-library')
    expect(div).toHaveTextContent('https://example.com/component-testing')
    expect(div).toHaveTextContent('likes 5')
    expect(screen.queryByText('like')).toBeNull()
    expect(screen.queryByText('remove')).toBeNull()
  })

  test('authenticated non-creator is shown only the like button', () => {
    render(
      <Blog blog={blog} handleLike={() => {}} handleRemove={() => {}} user={otherUser} />
    )

    expect(screen.getByText('like')).toBeDefined()
    expect(screen.queryByText('remove')).toBeNull()
  })

  test('the creator is also shown the delete button', () => {
    render(
      <Blog blog={blog} handleLike={() => {}} handleRemove={() => {}} user={creator} />
    )

    expect(screen.getByText('like')).toBeDefined()
    expect(screen.getByText('remove')).toBeDefined()
  })

  test('clicking the like button twice calls the handler twice', async () => {
    const userEvents = userEvent.setup()
    const mockHandler = vi.fn()

    render(
      <Blog blog={blog} handleLike={mockHandler} handleRemove={() => {}} user={creator} />
    )

    const likeButton = screen.getByText('like')
    await userEvents.click(likeButton)
    await userEvents.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})
