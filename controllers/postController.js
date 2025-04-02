// import posts from "../data/index.js";

let posts = [
	{ id: 1, title: "Post 1" },
	{ id: 2, title: "Post 2" },
	{ id: 3, title: "Post 3" },
	{ id: 4, title: "Post 4" },
];

const notFound = "Post not found",
	missingTitle = "Please include a title";

// @desc   Create a post
// @route  POST /api/posts
// @access Public
export const createPost = (req, res, next) => {
	const newPost = { id: Math.ceil(Math.random() * 100), title: req.body.title };

	if (!newPost.title) {
		const error = new Error(missingTitle);
		error.status = 400;
		return next(error);
	}

	posts.push(newPost);
	res.status(201).json(posts);
};

// @desc   Get all posts
// @route  GET /api/posts
// @access Public
export const getPosts = (req, res) => {
	const limit = parseInt(req.query.limit);
	// if limit is a positive number
	if (!isNaN(limit) && limit > 0) return res.status(200).json(posts.slice(0, limit));
	res.status(200).json(posts);
};

// @desc   Get a single post
// @route  GET /api/posts/:id
// @access Public
export const getSinglePost = (req, res, next) => {
	const id = parseInt(req.params.id);
	const post = posts.find((post) => post.id === id);

	if (!post) {
		const error = new Error(notFound);
		error.status = 404;
		return next(error);
	}

	res.status(200).json(post);
};

// @desc   Update a post
// @route  PUT /api/posts/:id
// @access Public
export const updatePost = (req, res, next) => {
	const id = parseInt(req.params.id);
	const post = posts.find((post) => post.id === id);

	if (!post) {
		const error = new Error(notFound);
		error.status = 404;
		return next(error);
	}

	const postUpdates = req.body;

	if (postUpdates.id) {
		const error = new Error("Changing the post id is prohibited");
		error.status = 403;
		return next(error);
	}

	if (!postUpdates.title) {
		const error = new Error(missingTitle);
		error.status = 400;
		return next(error);
	}

	post.title = title;
	res.status(200).json(posts);
};

// @desc   Delete a post
// @route  DELETE /api/posts/:id
// @access Public
export const deletePost = (req, res, next) => {
	const id = parseInt(req.params.id);
	const post = posts.find((post) => post.id === id);

	if (!post) {
		const error = new Error(notFound);
		error.status = 404;
		return next(error);
	}

	posts = posts.filter((post) => post.id !== id);
	res.status(200).json(posts);
};
