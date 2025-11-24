import React, { useState, useEffect } from 'react';
import Navbar from './shared/Navbar';
import { Avatar, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Heart, MessageCircle, Share2, Send, Image as ImageIcon, X } from 'lucide-react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { POST_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';

const Feed = () => {
    const { user } = useSelector(store => store.auth);
    const [posts, setPosts] = useState([]);
    const [input, setInput] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await axios.get(`${POST_API_END_POINT}/get`, { withCredentials: true });
                if (res.data.success) {
                    setPosts(res.data.posts);
                }
            } catch (error) {
                console.log(error);
            }
        };
        fetchPosts();
    }, []);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handlePost = async () => {
        if (!input.trim() && !selectedFile) return;

        const formData = new FormData();
        formData.append("content", input);
        if (selectedFile) {
            formData.append("file", selectedFile);
        }

        try {
            setLoading(true);
            const res = await axios.post(`${POST_API_END_POINT}/create`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true
            });
            if (res.data.success) {
                setPosts([res.data.post, ...posts]);
                setInput("");
                setSelectedFile(null);
                setPreview("");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to create post");
        } finally {
            setLoading(false);
        }
    };

    const handleLike = async (postId) => {
        try {
            const res = await axios.get(`${POST_API_END_POINT}/${postId}/like`, { withCredentials: true });
            if (res.data.success) {
                const updatedPosts = posts.map(post => {
                    if (post._id === postId) {
                        return {
                            ...post,
                            likes: post.likes.includes(user._id)
                                ? post.likes.filter(id => id !== user._id)
                                : [...post.likes, user._id]
                        };
                    }
                    return post;
                });
                setPosts(updatedPosts);
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to like post");
        }
    };

    const handleComment = async (postId, commentText) => {
        if (!commentText.trim()) return;
        try {
            const res = await axios.post(`${POST_API_END_POINT}/${postId}/comment`, { text: commentText }, { withCredentials: true });
            if (res.data.success) {
                const updatedPosts = posts.map(post => {
                    if (post._id === postId) {
                        return { ...post, comments: [...post.comments, res.data.comment] };
                    }
                    return post;
                });
                setPosts(updatedPosts);
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to add comment");
        }
    };

    return (
        <div className="bg-[#f3f2ef] min-h-screen">
            <Navbar />
            <div className="max-w-2xl mx-auto my-8 px-4">
                {/* Create Post Widget */}
                <div className="bg-white rounded-lg shadow p-4 mb-6 border border-gray-200">
                    <div className="flex gap-4">
                        <Avatar className="w-12 h-12">
                            <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} />
                        </Avatar>
                        <div className="w-full">
                            <textarea
                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all"
                                rows="3"
                                placeholder="Start a post, share your thoughts..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                            />
                            {preview && (
                                <div className="relative mt-2">
                                    <img src={preview} alt="Preview" className="w-full max-h-64 object-cover rounded-md" />
                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full"
                                        onClick={() => { setSelectedFile(null); setPreview(""); }}
                                    >
                                        <X className="w-4 h-4" />
                                    </Button>
                                </div>
                            )}
                            <div className="flex justify-between items-center mt-3">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="file"
                                        id="image-upload"
                                        className="hidden"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                    />
                                    <label htmlFor="image-upload" className="cursor-pointer flex items-center gap-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md transition-colors">
                                        <ImageIcon className="w-5 h-5 text-blue-500" />
                                        <span className="text-sm font-medium">Media</span>
                                    </label>
                                </div>
                                <Button onClick={handlePost} disabled={loading} className="bg-[#0a66c2] hover:bg-[#004182] text-white rounded-full px-6">
                                    {loading ? 'Posting...' : <><Send className="w-4 h-4 mr-2" /> Post</>}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Posts Feed */}
                <div className="space-y-4">
                    {posts.map((post) => (
                        <div key={post._id} className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
                            <div className="p-4 flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage src={post.user?.profile?.profilePhoto || "https://github.com/shadcn.png"} />
                                </Avatar>
                                <div>
                                    <h3 className="font-semibold text-sm text-gray-900">{post.user?.fullname || "Unknown User"}</h3>
                                    <p className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleDateString()} • {new Date(post.createdAt).toLocaleTimeString()}</p>
                                </div>
                            </div>
                            <div className="px-4 pb-2">
                                <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">{post.content}</p>
                                {post.image && (
                                    <img src={post.image} alt="Post content" className="mt-3 w-full rounded-md border border-gray-100" />
                                )}
                            </div>
                            <div className="px-4 py-2 border-t border-gray-100 flex justify-between items-center">
                                <Button
                                    onClick={() => handleLike(post._id)}
                                    variant="ghost"
                                    className={`flex-1 flex gap-2 hover:bg-gray-100 ${post.likes.includes(user?._id) ? 'text-blue-600' : 'text-gray-600'}`}
                                >
                                    <Heart className={`w-5 h-5 ${post.likes.includes(user?._id) ? 'fill-current' : ''}`} />
                                    <span className="text-xs font-medium">{post.likes.length} Likes</span>
                                </Button>
                                <Button variant="ghost" className="flex-1 flex gap-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900">
                                    <MessageCircle className="w-5 h-5" /> <span className="text-xs font-medium">{post.comments.length} Comments</span>
                                </Button>
                                <Button variant="ghost" className="flex-1 flex gap-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900">
                                    <Share2 className="w-5 h-5" /> <span className="text-xs font-medium">Share</span>
                                </Button>
                            </div>
                            {/* Comments Section (Simple View) */}
                            {post.comments.length > 0 && (
                                <div className="bg-gray-50 px-4 py-3 border-t border-gray-100">
                                    <div className="space-y-3">
                                        {post.comments.slice(0, 3).map((comment, index) => (
                                            <div key={index} className="flex gap-2 items-start">
                                                <Avatar className="w-6 h-6">
                                                    <AvatarImage src={comment.user?.profile?.profilePhoto || "https://github.com/shadcn.png"} />
                                                </Avatar>
                                                <div className="bg-white p-2 rounded-lg rounded-tl-none border border-gray-200 flex-1">
                                                    <p className="text-xs font-semibold">{comment.user?.fullname}</p>
                                                    <p className="text-xs text-gray-700">{comment.text}</p>
                                                </div>
                                            </div>
                                        ))}
                                        {post.comments.length > 3 && (
                                            <p className="text-xs text-blue-600 cursor-pointer hover:underline">View all comments</p>
                                        )}
                                    </div>
                                </div>
                            )}
                            {/* Add Comment Input */}
                            <div className="px-4 py-3 flex gap-2 items-center border-t border-gray-100">
                                <Avatar className="w-8 h-8">
                                    <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} />
                                </Avatar>
                                <form
                                    className="flex-1 flex gap-2"
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        handleComment(post._id, e.target.comment.value);
                                        e.target.reset();
                                    }}
                                >
                                    <input
                                        name="comment"
                                        type="text"
                                        placeholder="Add a comment..."
                                        className="flex-1 bg-gray-100 border-0 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                                    />
                                </form>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Feed;
