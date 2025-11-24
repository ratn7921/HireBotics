import React, { useEffect, useState } from 'react';
import Navbar from './shared/Navbar';
import { Avatar, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Heart, MessageCircle, Share2, MoreHorizontal, Image as ImageIcon, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { POST_API_END_POINT } from '@/utils/constant';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';

const Feed = () => {
    const [posts, setPosts] = useState([]);
    const [input, setInput] = useState("");
    const { user } = useSelector(store => store.auth);
    const [loading, setLoading] = useState(false);

    const fetchPosts = async () => {
        try {
            const res = await axios.get(`${POST_API_END_POINT}/get`, {
                withCredentials: true
            });
            if (res.data.success) {
                setPosts(res.data.posts);
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchPosts();
    }, []);

    const handlePostHandler = async () => {
        if (!input.trim()) return;

        try {
            setLoading(true);
            const res = await axios.post(`${POST_API_END_POINT}/create`, { content: input }, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            });

            if (res.data.success) {
                toast.success(res.data.message);
                setPosts([res.data.post, ...posts]);
                setInput("");
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-2xl mx-auto pt-20 px-4 pb-10">
                {/* Create Post Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
                    <div className="flex gap-4">
                        <Avatar className="cursor-pointer">
                            <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} />
                        </Avatar>
                        <div className="w-full">
                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="What's on your mind?"
                                className="w-full bg-transparent border-none focus:ring-0 resize-none text-lg placeholder-gray-400 min-h-[100px] outline-none"
                            />
                            <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-2">
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="icon" className="text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full">
                                        <ImageIcon className="h-5 w-5" />
                                    </Button>
                                </div>
                                <Button
                                    onClick={handlePostHandler}
                                    disabled={!input.trim() || loading}
                                    className="rounded-full bg-black text-white hover:bg-gray-800 px-6"
                                >
                                    {loading ? 'Posting...' : 'Post'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Feed Posts */}
                <div className="space-y-6">
                    {posts.length === 0 ? (
                        <div className="text-center text-gray-500 py-10">
                            No posts yet. Be the first to share something!
                        </div>
                    ) : (
                        posts.map((post, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                key={post._id}
                                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                            >
                                <div className="p-4">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="cursor-pointer border border-gray-100">
                                                <AvatarImage src={post.user?.profile?.profilePhoto || "https://github.com/shadcn.png"} />
                                            </Avatar>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 hover:underline cursor-pointer">
                                                    {post.user?.fullname || "Unknown User"}
                                                </h3>
                                                <p className="text-xs text-gray-500">
                                                    {new Date(post.createdAt).toLocaleDateString()} • {new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-600 rounded-full">
                                            <MoreHorizontal className="h-5 w-5" />
                                        </Button>
                                    </div>

                                    <p className="text-gray-800 mb-4 whitespace-pre-wrap leading-relaxed text-[15px]">
                                        {post.content}
                                    </p>

                                    {post.image && (
                                        <div className="mb-4 rounded-xl overflow-hidden border border-gray-100">
                                            <img src={post.image} alt="Post content" className="w-full h-auto object-cover" />
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                        <Button variant="ghost" className="flex-1 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full gap-2 transition-colors">
                                            <Heart className="h-5 w-5" />
                                            <span className="text-sm font-medium">{post.likes?.length || 0}</span>
                                        </Button>
                                        <Button variant="ghost" className="flex-1 text-gray-500 hover:text-blue-500 hover:bg-blue-50 rounded-full gap-2 transition-colors">
                                            <MessageCircle className="h-5 w-5" />
                                            <span className="text-sm font-medium">{post.comments?.length || 0}</span>
                                        </Button>
                                        <Button variant="ghost" className="flex-1 text-gray-500 hover:text-green-500 hover:bg-green-50 rounded-full gap-2 transition-colors">
                                            <Share2 className="h-5 w-5" />
                                            <span className="text-sm font-medium">Share</span>
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Feed;
