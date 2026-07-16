import { useEffect, useState } from "react";
import Card from "./components/Card";

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const getVideos = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/youtube/videos?page=1&limit=10&query=javascript&sortBy=keep%20one%3A%20mostLiked%20%7C%20mostViewed%20%7C%20latest%20%7C%20oldest",
          { signal: controller.signal },
        );
        const data = await response.json();
        setVideos(data.data.data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        setLoading(false);
      }
    };

    getVideos();

    return () => {
      setError("");
      controller.abort();
    };
  }, []);

  return (
    <main className='min-h-screen bg-gray-50 px-4 py-8 text-gray-950 sm:px-6 lg:px-10'>
      <section className='mx-auto max-w-7xl'>
        <div className='mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between'>
          <div>
            <p className='text-sm font-semibold uppercase tracking-wide text-red-600'>
              YouTube Listing
            </p>
            <h1 className='mt-2 text-3xl font-bold tracking-tight sm:text-4xl'>
              Latest videos
            </h1>
          </div>
          <p className='text-sm font-medium text-gray-500'>
            {videos.length} videos found
          </p>
        </div>

        {loading && (
          <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className='h-72 animate-pulse rounded-xl bg-white shadow-sm'
              >
                <div className='aspect-video rounded-xl bg-gray-200'></div>
                <div className='space-y-3 p-4'>
                  <div className='h-4 w-5/6 rounded bg-gray-200'></div>
                  <div className='h-4 w-2/3 rounded bg-gray-200'></div>
                  <div className='h-3 w-full rounded bg-gray-100'></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className='rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700'>
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className='grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {videos.map((video) => (
              <Card
                key={video.items.id}
                channel={video.items.snippet.channelTitle}
                title={video.items.snippet.title}
                description={video.items.snippet.description}
                thumbnail={video.items.snippet.thumbnails.medium.url}
                tags={video.items.snippet.tags}
                duration={video.items.contentDetails.duration}
                views={video.items.statistics.viewCount}
                likes={video.items.statistics.likeCount}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
