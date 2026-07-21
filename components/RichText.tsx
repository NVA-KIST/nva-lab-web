import type { RichTextSegment } from "@/lib/types";

export function RichText({ segments }: { segments: RichTextSegment[] }) {
  return (
    <>
      {segments.map((segment, index) => {
        if (!segment.text) return null;

        if (segment.bold && segment.italic) {
          return (
            <strong key={index}>
              <em>{segment.text}</em>
            </strong>
          );
        }

        if (segment.bold) {
          return <strong key={index}>{segment.text}</strong>;
        }

        if (segment.italic) {
          return <em key={index}>{segment.text}</em>;
        }

        return <span key={index}>{segment.text}</span>;
      })}
    </>
  );
}
