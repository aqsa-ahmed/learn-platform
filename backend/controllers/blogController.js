import Blog from '../models/Blog.js';

// @desc    Get all blogs
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res, next) => {
  try {
    const blogs = await Blog.find({ isPublished: true }).sort({ createdAt: -1 });
    res.json({ status: 'success', results: blogs.length, data: blogs });
  } catch (error) {
    next(error);
  }
};

// @desc    Get blog by id
// @route   GET /api/blogs/:id
// @access  Public
export const getBlogById = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      res.status(404);
      throw new Error('Blog not found');
    }
    
    // Increment views
    blog.views = (blog.views || 0) + 1;
    await blog.save();
    
    res.json({ status: 'success', data: blog });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new blog
// @route   POST /api/blogs
// @access  Private/Admin
export const createBlog = async (req, res, next) => {
  try {
    const { title, content, author, description, category, thumbnail, tags } = req.body;

    if (!title || !content || !author) {
      res.status(400);
      throw new Error('Please provide title, content, and author');
    }

    const blog = await Blog.create({
      title,
      content,
      author,
      description,
      category,
      thumbnail,
      tags: tags || [],
      createdBy: req.user.id,
    });

    res.status(201).json({ status: 'success', data: blog });
  } catch (error) {
    next(error);
  }
};

// @desc    Update blog
// @route   PUT /api/blogs/:id
// @access  Private/Admin
export const updateBlog = async (req, res, next) => {
  try {
    let blog = await Blog.findById(req.params.id);
    if (!blog) {
      res.status(404);
      throw new Error('Blog not found');
    }

    // Only admin or creator can update
    if (blog.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to update this blog');
    }

    blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({ status: 'success', data: blog });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
// @access  Private/Admin
export const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      res.status(404);
      throw new Error('Blog not found');
    }

    // Only admin or creator can delete
    if (blog.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to delete this blog');
    }

    await blog.deleteOne();
    res.json({ status: 'success', message: 'Blog deleted successfully' });
  } catch (error) {
    next(error);
  }
};
