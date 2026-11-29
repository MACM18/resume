ALTER TABLE "resumes"
  ADD COLUMN "ats_pdf_path" TEXT,
  ADD COLUMN "ats_pdf_source_hash" TEXT,
  ADD COLUMN "ats_pdf_generated_at" TIMESTAMP(3),
  ADD COLUMN "ats_pdf_error" TEXT;
