const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) {
    return null
  }
  const favorite = blogs.reduce((best, blog) => {
    return blog.likes > best.likes ? blog : best
  }, blogs[0])
  return {
    title: favorite.title,
    author: favorite.author,
    likes: favorite.likes,
  }
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) {
    return null
  }
  const counts = {}
  blogs.forEach((blog) => {
    counts[blog.author] = (counts[blog.author] || 0) + 1
  })
  const author = Object.keys(counts).reduce((best, name) => {
    return counts[name] > counts[best] ? name : best
  })
  return {
    author,
    blogs: counts[author],
  }
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) {
    return null
  }
  const likesByAuthor = {}
  blogs.forEach((blog) => {
    likesByAuthor[blog.author] = (likesByAuthor[blog.author] || 0) + blog.likes
  })
  const author = Object.keys(likesByAuthor).reduce((best, name) => {
    return likesByAuthor[name] > likesByAuthor[best] ? name : best
  })
  return {
    author,
    likes: likesByAuthor[author],
  }
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes,
}
