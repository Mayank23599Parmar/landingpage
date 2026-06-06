"use client";

import type React from "react";

interface EditableTextProps {
  value: string;
  field: string;
  sectionId: string;
  editable?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3";
  style?: React.CSSProperties;
}

export function EditableText({
  value,
  field,
  sectionId,
  editable,
  onFieldUpdate,
  className = "",
  as: Tag = "span",
  style,
}: EditableTextProps) {
  if (!editable) {
    return <Tag className={className} style={style}>{value}</Tag>;
  }

  return (
    <Tag
      contentEditable
      suppressContentEditableWarning
      style={style}
      className={`outline-dashed outline-2 outline-transparent hover:outline-blue-300 focus:outline-blue-500 ${className}`}
      onBlur={(e) =>
        onFieldUpdate?.(sectionId, field, e.currentTarget.innerText)
      }
    >
      {value}
    </Tag>
  );
}
