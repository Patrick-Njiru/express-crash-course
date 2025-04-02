document.addEventListener("DOMContentLoaded", () => {
	const outPut = document.querySelector("#output");
	const button = document.querySelector("#get-posts-btn");
	const form = document.querySelector("#add-post-form");

	// Get and Show posts
	const showPosts = async () => {
		try {
			const res = await fetch("http://localhost:5000/api/posts");
			if (!res.ok) {
				throw new Error("Network response was not ok");
			}
			const posts = await res.json();
			outPut.innerHTML = "";

			posts.reverse().forEach((post) => {
				const postItem = document.createElement("li");
				postItem.innerHTML = `<h3>${post.title}</h3>`;
				postItem.style =
					"display:flex; list-style: none; margin: 10px 0; padding: 10px; border: 1px solid #ccc; border-radius: 5px;";

				const deleteButton = document.createElement("button");
				deleteButton.innerText = "Delete";
				deleteButton.style =
					"color:red; margin-left: 20px; background: transparent; border: none; cursor: pointer;";
				deleteButton.addEventListener("click", () => deletePost(post.id));
				postItem.appendChild(deleteButton);

				outPut.appendChild(postItem);
			});
		} catch (error) {
			console.error("Error fetching posts:", error);
		}
	};

	const addPost = async (e) => {
		e.preventDefault();
		const title = e.target.title.value;

		try {
			const res = await fetch("http://localhost:5000/api/posts", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ title }),
			});

			if (!res.ok) {
				throw new Error("Network response was not ok");
			}

			showPosts();
		} catch (error) {
			console.error("Error adding post:", error);
		}
	};

	async function deletePost(id) {
		try {
			const res = await fetch(`http://localhost:5000/api/posts/${id}`, {
				method: "DELETE",
			});

			if (!res.ok) {
				throw new Error("Network response was not ok");
			}

			await showPosts();
		} catch (error) {
			console.error("Error deleting post:", error);
		}
	}

	// Event Listeners
	button.addEventListener("click", showPosts);
	form.addEventListener("submit", addPost);
});
