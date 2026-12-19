# Blog and admin area

| Address                 | What it does                          |
| ----------------------- | ------------------------------------- |
| `/blog`                 | Published posts, filterable by pillar |
| `/blog/your-post`       | One post                              |
| `/admin/login`          | Log in with email and password        |
| `/admin/blog`           | All posts and drafts: edit or delete  |
| `/admin/blog/new`       | Write a post                          |
| `/admin/blog/<id>/edit` | Change a post                         |
| `/admin/testimonials`   | Add, edit and delete testimonials     |

Until Supabase is connected, the admin pages show setup steps, `/blog` is empty and the rest of the
site works as usual.

## Set it up (once, by hand)

### 1. Create the project

At [supabase.com](https://supabase.com), create a new project. The free plan is enough.

### 2. Create the tables and the picture bucket

In the project open **SQL Editor > New query**, paste everything from `supabase/schema.sql` and
press **Run**. It creates:

| What                 | Purpose                                                        |
| -------------------- | -------------------------------------------------------------- |
| Table `blog_posts`   | The posts                                                      |
| Table `testimonials` | The testimonials                                               |
| Table `admins`       | Who may use the admin                                          |
| Bucket `blog-covers` | Cover pictures: public to view, 4 MB limit, JPG, PNG or WebP   |
| Security rules       | Visitors read published rows only; only admins change anything |

Check that **Storage** now lists a public bucket called `blog-covers`.

### 3. Add your two keys

Copy `.env.example` to a new file called `.env.local` in the same folder and fill in:

| Variable                        | Where to find it                                         |
| ------------------------------- | -------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | **Project Settings > API** (the project URL)             |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | **Project Settings > API Keys**: publishable or anon key |

Never use the secret / `service_role` key.

### 4. Create your login

**Authentication > Users > Add user**: your email and a strong password, with **Auto Confirm User**
ticked.

### 5. Make yourself an admin

In the SQL Editor, run this with your email:

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'you@example.com'
on conflict do nothing;
```

### 6. Restart

Stop and start `npm run dev`, then open <http://localhost:3000/admin/login>.

### On the live website

Add the same two variables in your hosting provider's settings, then **deploy again**. They are
read while the site is built, so adding them without a new deploy has no effect.

## Using it

### Blog posts

- The web address (slug) is made from the title; you can type your own. It does not change by itself
  once the post is saved.
- Leave the summary empty to use the first lines of the article.
- Turn **Published** on to show the post. Off means draft.
- A post saved in the admin appears on the site at once. A change made directly in Supabase appears
  within about a minute.
- Nutrition and senior wellness posts automatically show the "check with a professional" note.

The **Journal** (`/journal`) is separate and unchanged: its articles live in `src/data/`.

### Testimonials

- You can only publish one after ticking **written consent**.
- The site shows sample testimonials until you publish your first real one. From then on it shows
  only real ones.

Keep to the site's wording rules: no promises to cure, treat or heal anything.

### If Supabase is unreachable

Free Supabase projects pause after a period without use. While it is unreachable, the live site
keeps showing the last copy of each page it built successfully, and the admin cannot be used.
Resume the project in the Supabase dashboard. A new deploy made while it is paused has an empty blog
and the sample testimonials.

## How the code is organised (MVC)

| Layer          | Folder                                | Its one job                                                |
| -------------- | ------------------------------------- | ---------------------------------------------------------- |
| **Model**      | `src/models/`                         | Talks to the database and storage. Nothing else does.      |
| **View**       | `src/views/admin/`, `src/views/blog/` | What you see on screen.                                    |
| **Controller** | `src/controllers/`                    | Handles a button press: check login, check input, save.    |
| Routes         | `src/app/`                            | One small file per address. Gets data, hands it to a view. |

What happens when you press **Save post**:

```
BlogFormView.tsx        (view)        the form you filled in
      |
blogController.ts       (controller)  are you an admin? is everything filled in?
      |
blogModel.ts            (model)       uploads the picture, writes the row
      |
Supabase                (database)    checks again that you are an admin
      |
back to /admin/blog, and the public blog is refreshed
```

Every file, by topic:

| Topic        | Model                            | Controller                 | Views                                                         |
| ------------ | -------------------------------- | -------------------------- | ------------------------------------------------------------- |
| Login        | `authModel.ts`                   | `authController.ts`        | `LoginView.tsx`                                               |
| Public blog  | `blogModel.ts`, `blogContent.ts` | none (nothing to submit)   | `BlogListView.tsx`, `BlogCard.tsx`, `BlogPostView.tsx`        |
| Blog admin   | `blogModel.ts`, `blogContent.ts` | `blogController.ts`        | `BlogTableView.tsx`, `BlogFormView.tsx`, `RichTextEditor.tsx` |
| Testimonials | `testimonialModel.ts`            | `testimonialController.ts` | `TestimonialListView.tsx`, `TestimonialFormView.tsx`          |

Shared pieces: `AdminShell.tsx` (green top bar), `parts.tsx` (badges, messages, checkbox and
switch), `DeleteButton.tsx`, `guards.ts` (the admin check), `src/lib/supabase.js` (the connection)
and `src/proxy.ts` (sends logged-out visitors to the login page; it is Next.js 16's name for
middleware).

### Adding a new field

For example, an "author" on blog posts:

1. **Database:** run `alter table public.blog_posts add column author text not null default '';`
   and add the same line to `supabase/schema.sql`, below the table.
2. **Model:** add `author: string;` to `BlogPost`.
3. **Controller:** read it in `saveBlogPostAction` and add it to `input`.
4. **View:** add an `<Input name="author" ... />` to `BlogFormView.tsx`, and show it in
   `BlogPostView.tsx`.

## If something goes wrong

| You see                                   | What to check                                               |
| ----------------------------------------- | ----------------------------------------------------------- |
| "Connect Supabase to use the admin"       | `.env.local` exists, both values are filled, site restarted |
| "This account does not have admin access" | Steps 2 and 5 were run                                      |
| "Email or password is incorrect"          | The user exists and was confirmed (step 4)                  |
| "Could not load the posts"                | Step 2 was run in this same project                         |
| "The upload did not work"                 | **Storage** has a public `blog-covers` bucket (step 2)      |
