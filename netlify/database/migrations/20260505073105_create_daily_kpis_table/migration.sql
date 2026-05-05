CREATE TABLE "daily_kpis" (
	"id" serial PRIMARY KEY,
	"date" date NOT NULL,
	"branch" text NOT NULL,
	"arrival" integer DEFAULT 0 NOT NULL,
	"rts" integer DEFAULT 0 NOT NULL,
	"delivery" integer DEFAULT 0 NOT NULL,
	"pod" integer DEFAULT 0 NOT NULL,
	"reverse" integer DEFAULT 0 NOT NULL,
	"on_time_pickup" integer DEFAULT 0 NOT NULL,
	"cod" real DEFAULT 0 NOT NULL,
	"online" real DEFAULT 0 NOT NULL
);
