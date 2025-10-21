import React, { useEffect, useState } from "react";

// ✅ Define a type for the Post data
interface Post {
    id: number;
    title: string;
    body: string;
}

const PostList: React.FC = () => {
    // ✅ State for posts and loading
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    // ✅ Fetch data when component mounts
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/posts");
                const data: Post[] = await res.json();
                setPosts(data);
            } catch (error) {
                console.error("Error fetching posts:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return <p style={{ textAlign: "center" }}>Loading...</p>;
    }

    return (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
            <h1>📜 Post List</h1>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {posts.slice(0, 10).map((post) => (
                    <li
                        key={post.id}
                        style={{
                            border: "1px solid #ccc",
                            borderRadius: "8px",
                            padding: "10px",
                            margin: "10px auto",
                            width: "60%",
                            textAlign: "left",
                        }}
                    >
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PostList;
