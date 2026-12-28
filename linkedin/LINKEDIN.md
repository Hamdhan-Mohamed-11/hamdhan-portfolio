# LinkedIn profile kit

Images in this folder:

- `banner.png` (1584 x 396): upload under **Edit profile > background photo**. The left side is kept empty because your profile photo sits there.
- `post-gym.png`, `post-fluento.png`, `post-clinicconnect.png`, `post-rivo.png` (1200 x 1200): one image for each post below.
- Profile photo: use `../public/img/hamdhan-avatar.jpg` (square, head and shoulders).

To make another post image, open `post-card.html?name=...&tagline=...&kind=...&status=...&stack=a,b,c&bg=%23hex` in a browser and take a 1200 x 1200 screenshot.

---

## Headline (up to 220 characters)

Junior Full-Stack Developer at Zerostix | React, TypeScript, Node.js, PHP, Python | Building online stores, booking systems and learning platforms | BSc (Hons) Software Engineering

## About

I build web apps end to end, from the database to the button you click.

At Zerostix (Pvt) Ltd I started as a front-end developer and now take on full-stack work. I build and maintain live websites for Sri Lankan brands: Rivo (electronics), Freair (air conditioners), Rivon Lanka (electric vehicles) and Rover (bikes). That covers the storefront customers see and the admin panel the owners run their business from: orders, inventory, invoices, coupons, returns and warranty claims. I also moved the company's sites, databases and email to a new host without losing any data.

Outside work I'm finishing a BSc (Hons) in Software Engineering. My final-year project is a gym management system for Enhanz Fitness. It covers memberships, billing and QR check-in, and a local AI model drafts workout plans that a trainer approves before a member sees them.

What I work with:
- Front end: React, TypeScript, Next.js, Tailwind CSS, Three.js
- Back end: Node.js and Express, PHP, Python and Flask, Java
- Data: PostgreSQL, MySQL, Prisma, Supabase
- Hosting: Vercel, cPanel, DirectAdmin, DNS, SSL and mail

I'm open to full-stack and front-end roles. Portfolio: https://hamdhan-portfolio-phi.vercel.app
Email: hamdhanm30@gmail.com

## Featured section

Add these with **Add profile section > Recommended > Add featured**:
1. Link: https://hamdhan-portfolio-phi.vercel.app
2. Link: https://educeet-client-five.vercel.app
3. Link: https://rivo.lk
4. Media: your CV PDF (`../public/Hamdhan-Mohamed-Ameen-CV.pdf`)

## Experience entry

**Front-End Developer** at Zerostix (Pvt) Ltd, Apr 2026 to present
(If LinkedIn lets you add a second position at the same company, add "Full-Stack Developer", Oct 2026 to present.)

- Build and maintain production websites for Rivo, Freair, Rivon Lanka and Rover.
- Since Oct 2026, deliver full-stack features in PHP and MySQL: order management, inventory, invoices, coupons, returns and warranty claims.
- Moved the company's sites, databases and 15 mailboxes from HostGator to InterServer, including DNS, SSL and cron jobs.

Skills to tag: React, TypeScript, PHP, MySQL, Node.js, Web Hosting

## Education entries

- Kingston University (via ESOFT Metro Campus): BSc (Hons) Software Engineering, 2026 to 2027
- ESOFT Metro Campus: Pearson BTEC Level 5 HND in Computing (Software Engineering), 2024, Distinction (awarded May 2025)
- ESOFT Metro Campus: Diploma in Information Technology, 2022
- Kingswood College, Kandy: G.C.E. Advanced Level, 2024

## Skills (pin the top 3)

React, TypeScript, Node.js, PHP, MySQL, PostgreSQL, JavaScript, Next.js, Express.js, Python, Flask, Tailwind CSS, Prisma, Git, REST APIs, Web Hosting

---

## Posts

Post one a week rather than all at once. Attach the matching image. Swap `[link]` for the real URL.

### Post 1: introduction (attach banner.png or your photo)

Hi, I'm Hamdhan, a junior full-stack developer from Kandy.

For the last 9 months I've been at Zerostix, building live websites for Sri Lankan brands like Rivo, Freair, Rivon Lanka and Rover. I started on the front end, and for the last 3 months I've been taking on full-stack work too: the admin panels that shop owners use every day to manage orders, stock, invoices and returns.

I've just put my portfolio online with everything I've built so far: [link]

If you're hiring for a full-stack or front-end role, or you need a site built, I'd be glad to talk.

#webdevelopment #fullstack #react #srilanka

### Post 2: final-year project (attach post-gym.png)

My final-year project: a gym management system for Enhanz Fitness in Daulagala.

Most gyms I've seen still track memberships in a notebook. This system handles memberships, renewals, partial payments and invoices, with QR self check-in from a member's phone.

The part I'm most interested in is the AI. A local open-weight model drafts a workout plan, but only from exercises in an approved catalogue, and a trainer has to approve it before the member sees it. The AI helps, but a person makes the call.

Stack: React, TypeScript, Express, PostgreSQL and Prisma, with Ollama running the model locally.

I'll post updates as it comes together.

#finalyearproject #softwareengineering #ai #react #nodejs

### Post 3: Fluento (attach post-fluento.png)

Fluento (formerly Educeet) is a platform for live online English courses that I built with a friend.

Students enrol in a batch and pay by card through PayHere or by bank transfer, in full or in instalments. Classes run on Google Meet: the system creates the links, takes attendance and collects the recordings. Teachers share materials and set assignments, parents can manage their children's accounts, and admins see all of it.

What I learned: with payments, the hard part isn't the happy path. A payment gateway can call you twice, two students can grab the last seat at the same moment, and a user can try a URL they shouldn't. So every permission is checked on the server, seat holds are atomic, and payment callbacks are idempotent, so nobody gets charged or enrolled twice.

Live: https://educeet-client-five.vercel.app

#react #typescript #prisma #postgresql #payhere #edtech

### Post 4: client work (attach post-rivo.png)

Customers see the storefront of an online shop, but the owner spends all day in the admin panel.

For Rivo (rivo.lk), an electronics store, I worked on both sides. The storefront has categories, live search, product comparison and checkout. The admin panel covers inventory, orders, invoices and packing slips, coupons, returns and warranty claims.

We then reused the same platform for Freair (freair.lk), an air-conditioner store, and added installation requests.

Building something the client uses every day teaches you a lot about what "done" means.

#php #mysql #ecommerce #webdevelopment #srilanka

### Post 5: ClinicConnect (attach post-clinicconnect.png)

ClinicConnect is our group project: appointment and clinic management for a network of private clinics.

Patients find a doctor by specialisation, clinic or date and then book, reschedule or cancel. Reception staff can book for walk-ins and record attendance. Admins get reports on no-shows and demand.

We treated security as a feature: scrypt password hashing, CSRF tokens, account lockout, role checks on every endpoint, and double-booking blocked at the database level, not only in the UI.

Built with Python, Flask and SQLAlchemy on the back end and React with Tailwind on the front end.

#python #flask #react #softwareengineering #teamwork
