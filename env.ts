export const env = {
  DATABASE_URL: process.env.DATABASE_URL!,
  PORT: parseInt(process.env.PORT || "8080"),
  FCM_SERVER_KEY: process.env.FCM_SERVER_KEY || "",
  BASE_URL: process.env.BASE_URL || "http://localhost:8080",
  FORM_DOMAIN: process.env.FORM_DOMAIN || "http://localhost:8080",
  DEVICE_SECRET: process.env.DEVICE_SECRET || "",
  GEO_PROVIDER: (process.env.GEO_PROVIDER || "osm") as "osm",
};