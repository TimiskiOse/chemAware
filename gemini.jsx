import React, { useState, useEffect } from 'react';
import { 
  Leaf, User, Camera, ArrowLeft, LogOut, Home, PlusSquare, 
  MessageCircle, Heart, Send, Image as ImageIcon, MoreHorizontal, Trash2
} from 'lucide-react';

// --- 2. API LOGIC (Updated for Social) ---

const createPost = async (user, content, imageFile) => {
    try {
        let imageUrl = null;
        if (imageFile) {
            // In a real app, upload to storage here
            imageUrl = URL.createObjectURL(imageFile); // Using blob for local preview
        }

        await databases.createDocument(DATABASE_ID, POSTS_COLLECTION_ID, ID.unique(), {
            content,
            image_url: imageUrl,
            author_id: user.id,
            author_name: user.name,
            author_avatar: user.avatar
        });
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

const getPosts = async () => {
    try {
        const response = await databases.listDocuments(DATABASE_ID, POSTS_COLLECTION_ID, [Query.orderDesc('$createdAt')]);
        return response.documents;
    } catch (error) {
        return [];
    }
};

const toggleLikePost = async (postId, userId, currentLikes) => {
    try {
        let newLikes = [...currentLikes];
        if (newLikes.includes(userId)) {
            newLikes = newLikes.filter(id => id !== userId); // Unlike
        } else {
            newLikes.push(userId); // Like
        }
        
        // Update database
        await databases.updateDocument(DATABASE_ID, POSTS_COLLECTION_ID, postId, {
            likes: newLikes
        });
        
        return newLikes;
    } catch (error) {
        console.error(error);
        return currentLikes;
    }
};

const addCommentToPost = async (postId, user, text, currentComments) => {
    try {
        const newComment = {
            id: ID.unique(),
            text,
            author_name: user.name,
            created_at: new Date().toISOString()
        };
        const newComments = [...(currentComments || []), newComment];
        
        // Update post with new comment array
        await databases.updateDocument(DATABASE_ID, POSTS_COLLECTION_ID, postId, {
            comments: newComments
        });
        
        return newComments;
    } catch (error) {
        return currentComments;
    }
};

// ... (Authentication functions remain same as previous step, omitted for brevity but included in full run)
const loginUser = async (email, password) => {
    // Simulating login
    await account.createEmailPasswordSession(email, password);
    const acc = await account.get();
    const userDocs = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, []);
    const userDoc = userDocs.documents[0]; // simplistic mock fetch
    return { success: true, user: { id: acc.$id, name: userDoc?.name || acc.name, email: acc.email, avatar: userDoc?.avatar } };
};

const signUpUser = async (formData) => {
    const newUser = await account.create(ID.unique(), formData.email, formData.password, formData.name);
    await account.createEmailPasswordSession(formData.email, formData.password);
    let avatarUrl = null;
    if(formData.avatar) avatarUrl = URL.createObjectURL(formData.avatar); // Mock url
    
    await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        auth_id: newUser.$id, name: formData.name, email: formData.email, avatar: avatarUrl
    });
    return { success: true, user: { id: newUser.$id, name: formData.name, email: formData.email, avatar: avatarUrl } };
};

const getCurrentUser = async () => {
    try {
        const acc = await account.get();
        const userDocs = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, []);
        const userDoc = userDocs.documents[0];
        return { id: acc.$id, name: userDoc?.name || acc.name, email: acc.email, avatar: userDoc?.avatar };
    } catch (e) { return null; }
};

const logoutUser = async () => { await account.deleteSession(); return { success: true }; };


// --- 3. UI COMPONENTS ---

// --- COMPONENT: CREATE POST ---
const CreatePost = ({ user, onSuccess }) => {
    const [content, setContent] = useState('');
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content && !image) return;

        setLoading(true);
        await createPost(user, content, image);
        setLoading(false);
        setContent('');
        setImage(null);
        setPreview(null);
        onSuccess(); // Switch back to feed
    };

    return (
        <div className="max-w-xl mx-auto p-4">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Create New Post</h2>
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                
                {/* User Header */}
                <div className="flex items-center gap-3 mb-4">
                    {user.avatar ? (
                        <img src={user.avatar} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                            {user.name.charAt(0)}
                        </div>
                    )}
                    <span className="font-medium text-slate-900">{user.name}</span>
                </div>

                {/* Text Input */}
                <textarea
                    className="w-full p-0 border-none resize-none focus:ring-0 text-lg placeholder-slate-400 mb-4"
                    placeholder="What's happening in your community?"
                    rows="3"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                {/* Image Preview */}
                {preview && (
                    <div className="relative mb-4 rounded-lg overflow-hidden bg-slate-100">
                        <img src={preview} alt="Upload preview" className="w-full h-auto max-h-80 object-cover" />
                        <button 
                            type="button"
                            onClick={() => { setImage(null); setPreview(null); }}
                            className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {/* Footer Actions */}
                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                    <label className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 cursor-pointer p-2 rounded-lg hover:bg-emerald-50 transition-colors">
                        <ImageIcon className="w-5 h-5" />
                        <span className="text-sm font-medium">Add Photo</span>
                        <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                    </label>

                    <button 
                        disabled={loading || (!content && !image)}
                        className="bg-emerald-600 text-white px-6 py-2 rounded-full font-medium hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {loading ? 'Posting...' : 'Post'}
                    </button>
                </div>
            </form>
        </div>
    );
};

// --- COMPONENT: SINGLE POST CARD ---
const PostCard = ({ post, user }) => {
    const [liked, setLiked] = useState(post.likes?.includes(user.id) || false);
    const [likeCount, setLikeCount] = useState(post.likes?.length || 0);
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [comments, setComments] = useState(post.comments || []);

    const handleLike = async () => {
        // Optimistic UI update
        const isLiking = !liked;
        setLiked(isLiking);
        setLikeCount(prev => isLiking ? prev + 1 : prev - 1);
        
        // API Call
        await toggleLikePost(post.$id, user.id, post.likes || []);
    };

    const handleComment = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        const newCommentList = await addCommentToPost(post.$id, user, commentText, comments);
        setComments(newCommentList);
        setCommentText('');
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {post.author_avatar ? (
                        <img src={post.author_avatar} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                            {post.author_name?.charAt(0)}
                        </div>
                    )}
                    <div>
                        <p className="font-semibold text-slate-900">{post.author_name}</p>
                        <p className="text-xs text-slate-500">{new Date(post.$createdAt).toLocaleDateString()}</p>
                    </div>
                </div>
                <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal className="w-5 h-5" /></button>
            </div>

            {/* Content */}
            <div className="px-4 pb-2">
                <p className="text-slate-800 whitespace-pre-wrap">{post.content}</p>
            </div>
            
            {post.image_url && (
                <div className="mt-2">
                    <img src={post.image_url} alt="Post content" className="w-full h-auto max-h-[500px] object-cover bg-slate-50" />
                </div>
            )}

            {/* Actions */}
            <div className="px-4 py-3 border-t border-slate-100 flex items-center gap-6">
                <button 
                    onClick={handleLike}
                    className={`flex items-center gap-2 text-sm font-medium transition-colors ${liked ? 'text-red-500' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
                    {likeCount > 0 && <span>{likeCount}</span>}
                </button>
                <button 
                    onClick={() => setShowComments(!showComments)}
                    className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors"
                >
                    <MessageCircle className="w-5 h-5" />
                    {comments.length > 0 && <span>{comments.length}</span>}
                </button>
            </div>

            {/* Comments Section */}
            {showComments && (
                <div className="bg-slate-50 p-4 border-t border-slate-100">
                    {/* List */}
                    <div className="space-y-4 mb-4">
                        {comments.length === 0 && <p className="text-center text-sm text-slate-400">No comments yet. Be the first!</p>}
                        {comments.map((comment) => (
                            <div key={comment.id} className="flex gap-2">
                                <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm text-sm border border-slate-100 flex-1">
                                    <span className="font-bold text-slate-800 block mb-1">{comment.author_name}</span>
                                    <span className="text-slate-600">{comment.text}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    {/* Input */}
                    <form onSubmit={handleComment} className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Write a comment..."
                            className="flex-1 px-4 py-2 rounded-full border border-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm"
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                        />
                        <button disabled={!commentText.trim()} className="bg-emerald-600 text-white p-2 rounded-full hover:bg-emerald-700 disabled:opacity-50">
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

// --- COMPONENT: FEED SCREEN ---
const FeedScreen = ({ user }) => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPosts = async () => {
            const data = await getPosts();
            setPosts(data);
            setLoading(false);
        };
        loadPosts();
    }, []);

    if (loading) return <div className="p-8 text-center text-slate-500">Loading feed...</div>;

    return (
        <div className="max-w-xl mx-auto p-4 pb-20">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Community Feed</h1>
            {posts.length === 0 ? (
                <div className="text-center py-10 bg-white rounded-xl border border-slate-200 border-dashed">
                    <p className="text-slate-500">No posts yet. Start the conversation!</p>
                </div>
            ) : (
                posts.map(post => <PostCard key={post.$id} post={post} user={user} />)
            )}
        </div>
    );
};

// --- COMPONENT: APP SHELL (NAVIGATION) ---
const AppShell = ({ user, onLogout }) => {
    const [activeTab, setActiveTab] = useState('feed'); // 'feed' | 'create' | 'profile'

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Top Navbar */}
            <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-20">
                <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Leaf className="h-6 w-6 text-emerald-600" />
                        <span className="text-xl font-bold text-slate-800 hidden sm:block">ChemAware</span>
                    </div>
                    <button onClick={onLogout} className="p-2 text-slate-400 hover:text-red-500">
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="pb-20">
                {activeTab === 'feed' && <FeedScreen user={user} />}
                {activeTab === 'create' && <CreatePost user={user} onSuccess={() => setActiveTab('feed')} />}
                {activeTab === 'profile' && (
                    <div className="p-8 text-center">
                        <img src={user.avatar} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-white shadow" />
                        <h2 className="text-2xl font-bold">{user.name}</h2>
                        <p className="text-slate-500">{user.email}</p>
                        <div className="mt-8 p-4 bg-emerald-50 rounded-lg inline-block text-emerald-700">
                            Logged in as {user.id}
                        </div>
                    </div>
                )}
            </main>

            {/* Bottom Navigation Bar (Mobile Style) */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-20">
                <div className="max-w-md mx-auto flex justify-around p-2">
                    <button 
                        onClick={() => setActiveTab('feed')}
                        className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-colors ${activeTab === 'feed' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <Home className="w-6 h-6" />
                        <span className="text-[10px] font-bold">Feed</span>
                    </button>
                    
                    <button 
                        onClick={() => setActiveTab('create')}
                        className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-colors ${activeTab === 'create' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <PlusSquare className="w-6 h-6" />
                        <span className="text-[10px] font-bold">Post</span>
                    </button>
                    
                    <button 
                        onClick={() => setActiveTab('profile')}
                        className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-colors ${activeTab === 'profile' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <User className="w-6 h-6" />
                        <span className="text-[10px] font-bold">Profile</span>
                    </button>
                </div>
            </div>
        </div>
    );
};


