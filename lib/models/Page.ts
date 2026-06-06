import mongoose, { Schema, models, model } from "mongoose";
import type { PageSection, PageSEO, PageSettings } from "@/lib/types";

export interface IPage {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  slug: string;
  status: "draft" | "published";
  templateId: string;
  seo: PageSEO;
  settings: PageSettings;
  sections: PageSection[];
  createdAt: Date;
  updatedAt: Date;
}

const PageSchema = new Schema<IPage>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    slug: { type: String, required: true, unique: true },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
    templateId: { type: String, required: true },
    seo: {
      title: String,
      description: String,
      keywords: [String],
      ogImage: String,
      canonicalUrl: String,
    },
    settings: {
      primaryColor: { type: String, default: "#2563EB" },
      secondaryColor: { type: String, default: "#10B981" },
      backgroundColor: { type: String, default: "#FFFFFF" },
      textColor: { type: String, default: "#1F2937" },
      fontPairing: { type: String, default: "raleway_lato" },
      favicon: String,
    },
    sections: { type: Schema.Types.Mixed, default: [] },
  },
  { timestamps: true }
);

export const Page = models.Page || model<IPage>("Page", PageSchema);
