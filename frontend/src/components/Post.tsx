type PostProps = {
  title: string;
  content?: string;
  brandOverride?: string;
  newsFields?: {
    subtitle?: string | null;
    ctaLink?: string | null;
    highlightImage?: {
      sourceUrl: string;
    } | null;
  } | null;
};

export default function Post({ title, content, brandOverride, newsFields }: PostProps) {
  return (
    <article className="border rounded-lg shadow p-6 bg-white">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-2">{title}</h2>

      {/* Subtitle */}
      {newsFields?.subtitle && (
        <h3 className="text-lg text-gray-600 mb-3">{newsFields.subtitle}</h3>
      )}

      {/* Image */}
      {newsFields?.highlightImage?.sourceUrl ? (
        <img
          src={newsFields.highlightImage.sourceUrl}
          alt={title}
          className="w-full h-56 object-cover rounded mb-4"
        />
      ) : (
        <div className="w-full h-56 bg-gray-200 flex items-center justify-center text-gray-500 rounded mb-4">
          No image
        </div>
      )}

      {/* Content */}
      {content && (
        <div
          className="prose prose-gray mb-4"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}

      {/* CTA */}
      {newsFields?.ctaLink && (
        <a
          href={newsFields.ctaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-2 text-blue-600 underline"
        >
          Read more
        </a>
      )}

      {/* Brand */}
      <p className="text-sm text-gray-400 mt-3">
        Brand: {brandOverride || "N/A"}
      </p>
    </article>
  );
}