import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, Tag, Calendar } from "lucide-react";
import { POSTS } from "./Posts";

const LOREM = `
React continues to evolve as the leading choice for building modern user interfaces. With each major version, the team at Meta introduces features that fundamentally improve how we think about state, rendering, and application architecture.

## Concurrent Rendering

One of the most impactful additions is concurrent rendering, which allows React to interrupt and resume rendering work. This means your app stays responsive even while doing expensive computations in the background. The scheduler can prioritize urgent updates like user input over less critical background tasks.

\`\`\`tsx
function App() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  return (
    <>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      <SearchResults query={deferredQuery} />
    </>
  );
}
\`\`\`

## Automatic Batching

Previously, state updates inside event handlers were batched, but updates inside setTimeout, promises, or native event handlers were not. React 18 automatically batches all updates regardless of where they originate, reducing unnecessary re-renders.

## Suspense for Data Fetching

Suspense has been expanded beyond code-splitting to work with data fetching. Combined with server components, this enables a new architecture where you can stream data from the server and progressively render the UI.

## What's Next

The React team continues to invest in the compiler (React Compiler) which will automatically apply memoization, and the server components model which blurs the line between client and server rendering.
`.trim();

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = POSTS.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="text-center py-24 space-y-3">
        <p className="text-4xl">📭</p>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Post not found</h2>
        <Link to="/posts" className="text-brand-600 dark:text-brand-400 hover:underline text-sm">
          ← Back to posts
        </Link>
      </div>
    );
  }

  const related = POSTS.filter((p) => p.id !== post.id && p.tags.some((t) => post.tags.includes(t))).slice(0, 2);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
      >
        <ArrowLeft size={15} /> Back
      </button>

      <article className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-56 object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/800x400/0ea5e9/white?text=${encodeURIComponent(post.title.slice(0, 20))}`;
          }}
        />
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300">
                <Tag size={10} /> {t}
              </span>
            ))}
          </div>

          <h1 className="text-2xl font-bold text-gray-900 dark:text-white leading-snug">{post.title}</h1>

          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold">
                {post.avatar}
              </div>
              {post.author}
            </div>
            <span className="flex items-center gap-1"><Calendar size={13} /> {post.date}</span>
            <span className="flex items-center gap-1"><Clock size={13} /> {post.readTime}</span>
          </div>

          <div className="border-t border-gray-100 dark:border-gray-800 pt-4 prose prose-gray dark:prose-invert max-w-none">
            {LOREM.split("\n\n").map((block, i) => {
              if (block.startsWith("## ")) {
                return <h2 key={i} className="text-lg font-semibold text-gray-900 dark:text-white mt-6 mb-2">{block.slice(3)}</h2>;
              }
              if (block.startsWith("```")) {
                const code = block.replace(/^```\w*\n/, "").replace(/\n```$/, "");
                return (
                  <pre key={i} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 overflow-x-auto text-xs font-mono text-gray-800 dark:text-gray-200 my-4">
                    <code>{code}</code>
                  </pre>
                );
              }
              return <p key={i} className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{block}</p>;
            })}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900 dark:text-white">Related Posts</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {related.map((p) => (
              <Link
                key={p.id}
                to={`/posts/${p.id}`}
                className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-4 hover:shadow-sm transition-shadow"
              >
                <p className="font-medium text-gray-900 dark:text-gray-100 hover:text-brand-600 dark:hover:text-brand-400 text-sm">{p.title}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{p.readTime} read</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
