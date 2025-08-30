import client from "../lib/apollo-client";
import { gql } from "@apollo/client";
import NewsCard from "../components/NewsCard";
import Post from "../components/Post";

type NewsPost = {
  title: string;
  brandOverride?: string;
  newsFields?: {
    subtitle?: string;
    ctaLink?: string;
    highlightImage?: {
      sourceUrl: string;
    } | null;
  } | null;
};

type BlogPost = {
  id: string;
  title: string;
  content?: string;
  excerpt?: string;
  date: string;
};

export default async function HomePage() {
  const { data } = await client.query({
    query: gql`
      query GetAllNewsAndPosts {
        allNews {
          nodes {
            title
            brandOverride
            newsFields {
              subtitle
              ctaLink
              highlightImage {
                sourceUrl
              }
            }
          }
        }
        posts {
          nodes {
            id
            title
            content
            excerpt
            date
          }
        }
      }
    `,
    fetchPolicy: "no-cache",
  });

  const news: NewsPost[] = data?.allNews?.nodes || [];
  const blogPosts: BlogPost[] = data?.posts?.nodes || [];

  return (
    <main className="p-8">
         {/* --- Page Title --- */}
      <h1 className="text-5xl font-bold text-center mb-12">
        Wayne's WP Headless CMS Demo
      </h1>



      {/* --- Blog Posts Section --- */}
      {blogPosts.length > 0 && (
        <>
          <h1 className="text-3xl font-bold mt-12 mb-6">Blog Posts</h1>
          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="border p-6 rounded-lg bg-white shadow"
              >
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                <p className="text-sm text-gray-500 mb-3">
                  {new Date(post.date).toLocaleDateString()}
                </p>
                <div
                  className="text-gray-700 prose mb-4"
                  dangerouslySetInnerHTML={{ __html: post.excerpt || "" }}
                />
                <a href="#" className="text-blue-600 underline">
                  Read more
                </a>
              </div>
            ))}
          </div>



      {/* --- News Section --- */}
      <h1 className="text-3xl font-bold mb-6">News</h1>
      <div className="grid gap-6 md:grid-cols-3">
        {news.map((post, i) =>
          i === 0 ? (
            <Post key={i} {...post} /> // First item = full Post
          ) : (
            <NewsCard key={i} {...post} /> // Rest = NewsCard
          )
        )}
      </div>


        </>
      )}
    </main>
  );
}