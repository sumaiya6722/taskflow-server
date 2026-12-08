import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import mongoose from "mongoose";

export const createAuth = () => {
  return betterAuth({
    database: mongodbAdapter(mongoose.connection.getClient().db("taskflow")),

    emailAndPassword: {
      enabled: true,
    },

    trustedOrigins: [
      process.env.CLIENT_URL,
    ],

    secret: process.env.BETTER_AUTH_SECRET,

    baseURL: process.env.BETTER_AUTH_URL,
  })
}
