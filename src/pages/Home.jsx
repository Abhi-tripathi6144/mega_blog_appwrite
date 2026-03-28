import React, { useEffect, useState } from "react";
import appwriteService from "../appwrite/config";
import { Container, Postcard } from "../components";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import herobg from "../assets/bg_home.avif";

function Home() {
  const [posts, setPosts] = useState([]);
  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    appwriteService.getPosts().then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    });
  }, []);

  // Data for our new Blog Categories Section
  const categories = [
    {
      title: "Tech & Development",
      icon: "💻",
      description: "Share your software projects, coding tutorials, or deep dives into React, SQL, and web development.",
      color: "bg-blue-100 text-blue-600 border-blue-200"
    },
    {
      title: "Gaming & Esports",
      icon: "🎮",
      description: "Review new releases, share your best Valorant highlights, or discuss competitive gaming strategies.",
      color: "bg-purple-100 text-purple-600 border-purple-200"
    },
    {
      title: "Comics & Webtoons",
      icon: "📖",
      description: "Review digital comics, share platform recommendations, and discuss the latest character arcs.",
      color: "bg-pink-100 text-pink-600 border-pink-200"
    },
    {
      title: "Travel & Adventure",
      icon: "✈️",
      description: "Document your journeys, share hidden gems, and write guides for navigating new cities.",
      color: "bg-green-100 text-green-600 border-green-200"
    },
    {
      title: "Food & Culinary",
      icon: "🍳",
      description: "Post your favorite recipes, review local restaurants, and share your adventures in the kitchen.",
      color: "bg-orange-100 text-orange-600 border-orange-200"
    },
    {
      title: "Politics & Social",
      icon: "🌍",
      description: "Discuss current events, share opinion pieces, and engage in thoughtful commentary.",
      color: "bg-red-100 text-red-600 border-red-200"
    }
  ];

  return (
    <div className="w-full flex flex-col min-h-screen">
      
      {/* --- HERO SECTION --- */}
      <div
        className="w-full py-20 lg:py-40 flex-grow flex items-center bg-cover bg-center relative"
        style={{ backgroundImage: `url(${herobg})` }}
      >
        {/* Optional dark overlay to make text pop against the background image */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        <Container>
          <div className="text-center max-w-3xl mx-auto relative z-10">
            <h1 className="text-5xl font-extrabold text-white tracking-tight sm:text-6xl mb-6 drop-shadow-lg">
              Welcome to <span className="text-blue-400">Mega Blog</span>
            </h1>
            <p className="text-lg text-gray-100 mb-8 font-light drop-shadow-md">
              Dive into a world of insightful articles, creative stories, and
              expert tutorials. Join our community of writers and readers today.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link
                to="/all-posts"
                className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition duration-200 shadow-lg"
              >
                Explore Posts
              </Link>
              {authStatus ? (
                <Link
                  to="/add-post"
                  className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-200 shadow-lg"
                >
                  Create a Post
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-200 shadow-lg"
                >
                  Sign In to Write
                </Link>
              )}
            </div>
          </div>
        </Container>
      </div>

      {/* --- REVIEWS / ABOUT SECTION --- */}
      <div className="w-full py-16 bg-gray-50 border-b border-gray-200">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why <span className="text-blue-600">Writers</span> Love Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join thousands of creators who have found their voice on our platform.
            </p>
          </div>
          
          <div className="flex flex-wrap -m-4">
            {/* Review Card 1 */}
            <div className="p-4 w-full md:w-1/3">
              <div className="h-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <p className="leading-relaxed mb-6 italic text-gray-600">
                  "Mega Blog completely changed how I share my stories. The editing tools are seamless."
                </p>
                <div className="inline-flex items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">S</div>
                  <span className="flex-grow flex flex-col pl-4">
                    <span className="title-font font-semibold text-gray-900">Sarah Jenkins</span>
                    <span className="text-gray-500 text-sm">Tech Blogger</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Review Card 2 */}
            <div className="p-4 w-full md:w-1/3">
              <div className="h-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <p className="leading-relaxed mb-6 italic text-gray-600">
                  "I was looking for a platform that was clean, fast, and easy to use. Setting up took minutes."
                </p>
                <div className="inline-flex items-center">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">M</div>
                  <span className="flex-grow flex flex-col pl-4">
                    <span className="title-font font-semibold text-gray-900">Marcus Cole</span>
                    <span className="text-gray-500 text-sm">Developer</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Review Card 3 */}
            <div className="p-4 w-full md:w-1/3">
              <div className="h-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <p className="leading-relaxed mb-6 italic text-gray-600">
                  "The reading experience is unmatched. I love waking up and browsing the latest articles."
                </p>
                <div className="inline-flex items-center">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">E</div>
                  <span className="flex-grow flex flex-col pl-4">
                    <span className="title-font font-semibold text-gray-900">Elena Rostova</span>
                    <span className="text-gray-500 text-sm">Avid Reader</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* --- NEW EXPLORE TOPICS SECTION --- */}
      <div className="w-full py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Find Your <span className="text-blue-600">Niche</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Not sure what to write about? Explore some of our most popular topics to get inspired.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-2xl p-6 shadow-sm border ${category.color.split(' ')[2]} hover:shadow-md transition-shadow duration-300`}
              >
                <div className={`w-12 h-12 rounded-full ${category.color.split(' ')[0]} ${category.color.split(' ')[1]} flex items-center justify-center text-2xl mb-4`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{category.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {category.description}
                </p>
                <Link 
                  to="/add-post" 
                  className={`text-sm font-semibold hover:underline ${category.color.split(' ')[1]}`}
                >
                  Start writing →
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* --- RECENT POSTS SECTION --- */}
      {posts.length > 0 && (
        <div className="py-16 bg-gray-50 border-t border-gray-200 w-full">
          <Container>
            <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
              Latest Articles
            </h2>
            <div className="flex flex-wrap -m-2">
              {posts.slice(0, 4).map((post) => (
                <div key={post.$id} className="p-2 w-full sm:w-1/2 md:w-1/4">
                  <Postcard {...post} />
                </div>
              ))}
            </div>
          </Container>
        </div>
      )}
    </div>
  );
}

export default Home;