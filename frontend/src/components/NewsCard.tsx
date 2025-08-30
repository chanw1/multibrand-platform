type NewsProps = {
  title: string;
  brandOverride?: string;
  newsFields?: {
    subtitle?: string | null;
    ctaLink?: string | null;
    highlightImage?: {
      sourceUrl: string;
    } | null;
  } | null;
};

export default function NewsCard({ title, brandOverride, newsFields }: NewsProps) {
  return (
    <div className="border rounded-lg shadow p-4 bg-white">
      <h2 className="text-xl font-semibold">{title}</h2>

      {/* Subtitle fallback */}
      <p className="text-gray-600">
        {newsFields?.subtitle || "No subtitle provided"}
      </p>

      {/* Image fallback */}
      {newsFields?.highlightImage?.sourceUrl ? (
        <img
          src={newsFields.highlightImage.sourceUrl}
          alt={title}
          className="w-full h-48 object-cover rounded mt-3"
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 rounded mt-3 flex items-center justify-center text-gray-500">
          No image
        </div>
      )}

      {/* CTA Link fallback */}
      {newsFields?.ctaLink ? (
        <a
          href={newsFields.ctaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-3 text-blue-600 underline"
        >
          Read more
        </a>
      ) : (
        <p className="text-sm text-gray-400 mt-3">No link provided</p>
      )}

      <p className="text-sm text-gray-500 mt-2">
        Brand: {brandOverride || "N/A"}
      </p>
    </div>
  );
}