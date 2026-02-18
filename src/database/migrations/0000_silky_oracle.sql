CREATE TABLE "zip_codes" (
	"zipCode" varchar(8) PRIMARY KEY NOT NULL,
	"street" varchar NOT NULL,
	"neighborhood" varchar NOT NULL,
	"city" varchar NOT NULL,
	"state" varchar NOT NULL,
	"isFavorited" boolean DEFAULT false
);
