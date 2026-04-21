import Post from '../models/Post.js';

export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('authorId', 'name city role')
      .populate('likes', 'name')
      .populate('comments.userId', 'name')
      .sort({ createdAt: -1 });
    
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPost = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ 
        message: 'Post content cannot be empty' 
      });
    }

    const post = await Post.create({
      content: content.trim(),
      authorId: req.user._id,
      likes: [],
      comments: []
    });

    const populatedPost = await Post.findById(post._id)
      .populate('authorId', 'name city role')
      .populate('likes', 'name')
      .populate('comments.userId', 'name');

    res.status(201).json(populatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const likePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user._id;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const isLiked = post.likes.includes(userId);

    if (isLiked) {
      post.likes = post.likes.filter(id => id.toString() !== userId.toString());
    } else {
      post.likes.push(userId);
    }

    await post.save();

    const updatedPost = await Post.findById(postId)
      .populate('authorId', 'name city role')
      .populate('likes', 'name')
      .populate('comments.userId', 'name');

    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const { content } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ 
        message: 'Comment content cannot be empty' 
      });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    post.comments.push({
      userId: req.user._id,
      content: content.trim()
    });

    await post.save();

    const updatedPost = await Post.findById(postId)
      .populate('authorId', 'name city role')
      .populate('likes', 'name')
      .populate('comments.userId', 'name');

    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

