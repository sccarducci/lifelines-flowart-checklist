# Lifelines FlowArt Checklist

A responsive collection checklist based on the supplied Canva design. Each signed-in person has their own checklist, stored in Supabase and available when they sign in on another device.

## Set up Supabase

1. Create a Supabase project.
2. In **Project Settings → API**, copy the project URL and the publishable (anon) key into `config.js`. These are browser-safe public values; never put a `service_role` key in this app.
3. In the Supabase SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql).
4. In **Authentication → URL Configuration**, set the site URL to your deployed site and add its URL to the redirect allow list. For local development, also allow `http://localhost:8000`.
5. Serve this folder over HTTP (for example, `python3 -m http.server 8000`) and open `http://localhost:8000`.

The app uses Supabase email magic links. Configure an email provider in Supabase before inviting users. Once connected, each person's rows are isolated by Supabase Row Level Security.

## Deploy

This is a static site: deploy the repository root to any static hosting provider. Set the deployed URL in Supabase's auth URL configuration. No server-side secrets are required by the frontend.
