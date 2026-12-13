import { betterAuth } from "better-auth/minimal";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "@better-auth/mongo-adapter";
import {db} from "@/lib/db";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";

import * as schema from "@/lib/db/auth-schema";

// const client = new MongoClient(process.env.BETTER_AUTH_MONGODB_URL as string);
// const db = client.db("Bazer-Dor");

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        google: {
            clientId: process.env.BETTER_AUTH_GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.BETTER_AUTH_GOOGLE_SECRET_KEY as string,
        },
        github: {
            clientId: process.env.BETTER_AUTH_GITHUB_CLIENT_ID as string,
            clientSecret: process.env.BETTER_AUTH_GITHUB_SECRET_KEY as string,
        },
    },
    // database: mongodbAdapter(db, {
    //     client,
    // }),
    database: drizzleAdapter(db,{
        provider: "mysql",
        schema,
    })
});