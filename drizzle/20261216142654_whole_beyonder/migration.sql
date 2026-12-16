CREATE TABLE "Books" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"title" text NOT NULL,
	"author" text NOT NULL,
	"summary" text NOT NULL,
	"date" timestamp DEFAULT now() NOT NULL
);
