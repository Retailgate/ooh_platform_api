
import * as config from "./src/config/config";
import cors from "cors";
import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import { UserRoute } from "./src/routes/user.route";
import { APIRoute } from "./src/routes/api.route";
import { CompanyRoute } from "./src/routes/company.route";
import { SitesRoute } from "./src/routes/sites.route";
import { MiscRoute } from "./src/routes/misc.route";
import { ImpressionsRoute } from "./src/routes/impressions.route";
import { BehaviorsRoute } from "./src/routes/behaviors.route";
import { RoleRoute } from "./src/routes/role.route";
import UploadRoute from "./src/routes/upload.route";

const app = express();

const allowedOrigins = [
  "http://localhost:1021",
  "http://localhost:1022",
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3001",
  "https://ooh.scmiph.com",
  "https://ooh-ad.scmiph.com",
];

app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.text());
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));

app.use("/user", UserRoute);
app.use("/sites", SitesRoute);
app.use("/api", APIRoute);
app.use("/company", CompanyRoute);
app.use("/misc", MiscRoute);
app.use("/uploads", UploadRoute);
app.use("/impressions", ImpressionsRoute);
app.use("/behaviors", BehaviorsRoute);
app.use("/roles", RoleRoute);

app.get("/", (req, res) => {
  res.send("OOH Incites API Server is online.");
});

// Apache handles HTTPS. Express only listens locally over HTTP.
const port = Number(config.env.PORT) || 3001;

app.listen(port, "127.0.0.1", () => {
  console.log(`OOH Incites API running at http://127.0.0.1:${port}`);
});
