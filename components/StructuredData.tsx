
'use client';

interface StructuredDataProps {
  type: 'restaurant' | 'hotel' | 'attraction' | 'event' | 'article';
  data: any;
}

export default function StructuredData({ type, data }: StructuredDataProps) {
  const generateSchema = () => {
    const baseSchema = {
      "@context": "https://schema.org"
    };

    switch (type) {
      case 'restaurant':
        return {
          ...baseSchema,
          "@type": "Restaurant",
          "name": data.name,
          "description": data.description,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": data.address,
            "addressLocality": "Bodrum",
            "addressRegion": "Muğla",
            "addressCountry": "TR"
          },
          "telephone": data.phone,
          "url": data.website,
          "image": data.image,
          "priceRange": data.priceRange || "$$",
          "aggregateRating": data.rating ? {
            "@type": "AggregateRating",
            "ratingValue": data.rating,
            "reviewCount": data.reviewCount || 1
          } : undefined,
          "geo": data.coordinates ? {
            "@type": "GeoCoordinates",
            "latitude": data.coordinates.lat,
            "longitude": data.coordinates.lng
          } : undefined,
          "openingHours": data.hours || ["Mo-Su 09:00-23:00"],
          "servesCuisine": data.cuisine || ["Turkish", "Mediterranean"]
        };

      case 'hotel':
        return {
          ...baseSchema,
          "@type": "Hotel",
          "name": data.name,
          "description": data.description,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": data.address,
            "addressLocality": "Bodrum",
            "addressRegion": "Muğla",
            "addressCountry": "TR"
          },
          "telephone": data.phone,
          "url": data.website,
          "image": data.image,
          "priceRange": data.priceRange || "$$$",
          "aggregateRating": data.rating ? {
            "@type": "AggregateRating",
            "ratingValue": data.rating,
            "reviewCount": data.reviewCount || 1
          } : undefined,
          "geo": data.coordinates ? {
            "@type": "GeoCoordinates",
            "latitude": data.coordinates.lat,
            "longitude": data.coordinates.lng
          } : undefined,
          "amenityFeature": data.amenities?.map((amenity: string) => ({
            "@type": "LocationFeatureSpecification",
            "name": amenity
          })) || []
        };

      case 'attraction':
        return {
          ...baseSchema,
          "@type": "TouristAttraction",
          "name": data.name,
          "description": data.description,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": data.address,
            "addressLocality": "Bodrum",
            "addressRegion": "Muğla",
            "addressCountry": "TR"
          },
          "image": data.image,
          "url": data.website,
          "aggregateRating": data.rating ? {
            "@type": "AggregateRating",
            "ratingValue": data.rating,
            "reviewCount": data.reviewCount || 1
          } : undefined,
          "geo": data.coordinates ? {
            "@type": "GeoCoordinates",
            "latitude": data.coordinates.lat,
            "longitude": data.coordinates.lng
          } : undefined,
          "openingHours": data.hours || ["Mo-Su 09:00-18:00"]
        };

      case 'event':
        return {
          ...baseSchema,
          "@type": "Event",
          "name": data.name,
          "description": data.description,
          "startDate": data.startDate,
          "endDate": data.endDate,
          "location": {
            "@type": "Place",
            "name": data.venue,
            "address": {
              "@type": "PostalAddress",
              "streetAddress": data.address,
              "addressLocality": "Bodrum",
              "addressRegion": "Muğla",
              "addressCountry": "TR"
            }
          },
          "image": data.image,
          "url": data.website,
          "eventStatus": "https://schema.org/EventScheduled",
          "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
          "organizer": {
            "@type": "Organization",
            "name": data.organizer || "365bodrum"
          }
        };

      case 'article':
        return {
          ...baseSchema,
          "@type": "Article",
          "headline": data.title,
          "description": data.description,
          "image": data.image,
          "author": {
            "@type": "Person",
            "name": data.author || "365bodrum Team"
          },
          "publisher": {
            "@type": "Organization",
            "name": "365bodrum",
            "logo": {
              "@type": "ImageObject",
              "url": "https://365bodrum.com/logo.png"
            }
          },
          "datePublished": data.publishDate,
          "dateModified": data.modifiedDate || data.publishDate,
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": data.url
          }
        };

      default:
        return baseSchema;
    }
  };

  const schema = generateSchema();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema)
      }}
    />
  );
}
